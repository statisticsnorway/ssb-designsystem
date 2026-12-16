/**
 * Generates llms.txt and plain markdown versions of the Storybook docs.
 *
 * Reads storybook-static/index.json (created by `storybook build`) and writes
 *   storybook-static/llms.txt
 *   storybook-static/docs/<slug>.md
 *
 * Set LLMS_BASE_URL (e.g. https://design.ssb.no) to get absolute links.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

interface IndexEntry {
  id: string
  title: string
  name: string
  importPath: string
  type: 'docs' | 'story'
  exportName?: string
  storiesImports?: string[]
}

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const storybookDir = join(root, 'apps', 'storybook')
const outDir = join(storybookDir, 'storybook-static')
const baseUrl = (process.env.LLMS_BASE_URL ?? '').replace(/\/+$/, '')

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/æ/g, 'ae')
    .replace(/ø/g, 'o')
    .replace(/å/g, 'a')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

// Strips JSX/HTML tags and normalizes indentation left behind by removed wrapper elements
function tidy(text: string) {
  const lines: string[] = []
  let fenceIndent: number | undefined

  for (const line of text.split('\n')) {
    if (/^\s*```/.test(line)) {
      fenceIndent = fenceIndent === undefined ? line.length - line.trimStart().length : undefined
      lines.push(line.trimStart())
    } else if (fenceIndent !== undefined) {
      lines.push(line.slice(Math.min(fenceIndent, line.length - line.trimStart().length)))
    } else {
      lines.push(/^\s*([-*]|\d+\.)\s/.test(line) ? line.trimEnd() : line.trim())
    }
  }

  return lines.join('\n')
}

function mdxToMarkdown(
  mdx: string,
  resolveStory: (exportName: string) => { url: string; source?: string } | undefined
) {
  const withoutTags = mdx
    // Import/export statements
    .replace(/^(import|export)\s[\s\S]*?(?:from\s+)?['"][^'"]+['"];?\s*$/gm, '')
    // Canvas -> link to the live story
    .replace(/<Canvas\s+of=\{\s*\w+\.(\w+)\s*\}\s*\/>/g, (_, name: string) => {
      const story = resolveStory(name)
      if (!story) return ''
      const code = story.source ? `\n\n\`\`\`tsx\n${story.source}\n\`\`\`` : ''
      return `[Eksempel: ${name}](${story.url})${code}`
    })
    .split(/(^\s*```[\s\S]*?^\s*```)/m)
    .map((part, i) => (i % 2 === 1 ? part : part.replace(/<\/?[A-Za-z][^<>]*>/g, '').replace(/^\s*\{.*\}\s*$/gm, '')))
    .join('')

  return (
    tidy(withoutTags)
      .replace(/\n{3,}/g, '\n\n')
      .trim() + '\n'
  )
}

const index = JSON.parse(await readFile(join(outDir, 'index.json'), 'utf8')) as {
  entries: Record<string, IndexEntry>
}
const entries = Object.values(index.entries)
const docs = entries.filter((entry) => entry.type === 'docs')

const storiesByImport = new Map<string, Map<string, string>>()
for (const entry of entries) {
  if (entry.type === 'story' && entry.exportName) {
    const byExport = storiesByImport.get(entry.importPath) ?? new Map<string, string>()
    byExport.set(entry.exportName, entry.id)
    storiesByImport.set(entry.importPath, byExport)
  }
}

// Returns the source of each top-level `export const X` block in a stories file
function extractStorySources(code: string) {
  const sources = new Map<string, string>()
  const parts = code.split(/^(?=export const \w+)/m)
  for (const part of parts) {
    const name = /^export const (\w+)/.exec(part)?.[1]
    if (name) sources.set(name, part.trim())
  }
  return sources
}

const groups = new Map<string, { title: string; url: string }[]>()
const usedSlugs = new Set<string>()

await mkdir(join(outDir, 'docs'), { recursive: true })

for (const doc of docs) {
  const [group, ...rest] = doc.title.split('/')
  const hasGroup = rest.length > 0
  const groupName = hasGroup ? group : 'Generelt'
  const title = hasGroup ? rest.join('/') : doc.title

  let slug = slugify(doc.title)
  while (usedSlugs.has(slug)) slug += '-2'
  usedSlugs.add(slug)

  const storySources = new Map<string, Map<string, string>>()
  for (const storiesPath of doc.storiesImports ?? []) {
    const code = await readFile(join(storybookDir, storiesPath), 'utf8')
    storySources.set(storiesPath, extractStorySources(code))
  }

  const resolveStory = (exportName: string) => {
    for (const storiesPath of doc.storiesImports ?? []) {
      const id = storiesByImport.get(storiesPath)?.get(exportName)
      if (id) {
        return {
          url: `${baseUrl}/iframe.html?id=${id}&viewMode=story`,
          source: storySources.get(storiesPath)?.get(exportName),
        }
      }
    }
    return undefined
  }

  const mdx = await readFile(join(storybookDir, doc.importPath), 'utf8')
  await writeFile(join(outDir, 'docs', `${slug}.md`), mdxToMarkdown(mdx, resolveStory))

  const links = groups.get(groupName) ?? []
  links.push({ title, url: `${baseUrl}/docs/${slug}.md` })
  groups.set(groupName, links)
}

const sections = [...groups.entries()].map(
  ([name, links]) => `## ${name}\n\n${links.map((link) => `- [${link.title}](${link.url})`).join('\n')}`
)

const llmsTxt = `# SSB Designsystem

> Designsystemet for Statistisk sentralbyrå (SSB). Bygger på Digdirs Designsystemet med SSB-spesifikke tokens, CSS og React-komponenter.

${sections.join('\n\n')}
`

await writeFile(join(outDir, 'llms.txt'), llmsTxt)
console.log(`Generated llms.txt and ${docs.length} markdown files in ${outDir}`)
