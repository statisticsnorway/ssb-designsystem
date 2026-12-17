# Build Storybook
# pnpm 12.29.0 https://github.com/pnpm/pnpm/pkgs/container/pnpm/versions
FROM ghcr.io/pnpm/pnpm@sha256:3124aecab7198bf53e203bad0cb9bb21e07840bffaad6482737bc7ec28c4a448 AS builder

RUN pnpm runtime set node 24 -g

WORKDIR /app

ENV CI=true

# Copy workspace manifests first to improve build caching
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/storybook/package.json ./apps/storybook/package.json
COPY packages/css/package.json ./packages/css/package.json
COPY packages/react/package.json ./packages/react/package.json

# Install dependencies for Storybook and its workspace dependencies
RUN --mount=type=cache,id=pnpm,target=/pnpm/store \
    pnpm install --frozen-lockfile --filter @statisticsnorway/storybook...

# Copy source code and build Storybook
COPY . .

RUN pnpm build:css && pnpm storybook:build

# Serve the static Storybook files
# Unprivileged image runs as non-root and writes temp/pid files to /tmp,
# which is required on NAIS (read-only root filesystem).
FROM nginxinc/nginx-unprivileged:stable-alpine-slim AS runner

COPY apps/storybook/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/apps/storybook/storybook-static /usr/share/nginx/html

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]