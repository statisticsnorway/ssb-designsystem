# @statisticsnorway/design-react

## 0.3.2

### Patch Changes

- 7d788cd0003ec8056cc873c43ab8a1f78b1c802b: Update Digdir Designsystemet to 1.26.0.

## 0.3.1

### Patch Changes

- Update dependencies, including Digdir Designsystemet from 1.24.1 to 1.25.0.

See the [Digdir release notes](https://github.com/digdir/designsystemet/releases/tag/v1.25.0) for details.

## 0.3.0

### Minor Changes

- Update Digdir dependencies from 1.23.0 to 1.24.1.
- Replace `EXPERIMENTAL_AvatarStack` with `AvatarStack`.
- Update component stories to reflect changes and deprecations in Digdir v1.24.0 and v1.24.1.

### Deprecations

- Digdir has deprecated `Search`, `Search.Input`, `Search.Clear` and `Search.Button`. Use `Input` with the CSS-based search pattern instead.
- Digdir has deprecated `TriggerContext` and `Trigger` for Dialog, Dropdown and Popover. These will be removed in the next major version.

### Designsystemet

See the Digdir release notes for details about the updates:

- [Release v1.24.0](https://github.com/digdir/designsystemet/releases/tag/v1.24.0)
- [Release v1.24.1](https://github.com/digdir/designsystemet/releases/tag/v1.24.1)

## 0.2.4

### Patch Changes

- Update dependencies, including Designsystemet packages

### Designsystemet

- Update `@digdir/designsystemet-react` from 1.21.0 to 1.23.0.

  See the Digdir release notes:
  - [Release v1.22.0](https://github.com/digdir/designsystemet/releases/tag/v1.22.0)
  - [Release v1.23.0](https://github.com/digdir/designsystemet/releases/tag/v1.23.0)

- Update `@navikt/aksel-icons` to 8.18.0.

## 0.2.3

### Patch Changes

- 69e85b483b44d4d267cf0456c9cbe014fef65d50: Update Digdir packages to [v1.21.1 ](https://github.com/digdir/designsystemet/releases/tag/v1.21.1) and export EXPERIMENTAL_FileUpload.

## 0.2.2

### Patch Changes

- 4a1dcdb: Update dependencies, including Designsystemet packages

  ### Designsystemet
  - Update Digdir Designsystemet from 1.19.1 to 1.21.0.

    See the release notes:
    - [Release - v1.20.0 ](https://github.com/digdir/designsystemet/releases/tag/v1.20.0)
    - [Release - v1.20.1 ](https://github.com/digdir/designsystemet/releases/tag/v1.20.1)
    - [Release - v1.21.0 ](https://github.com/digdir/designsystemet/releases/tag/v1.21.0)

## 0.2.1

### Patch Changes

- 4ffcf3a: Update Digdir Designsystemet from 1.18.0 to 1.19.1.

  See the [Digdir v1.19.0 release notes](https://github.com/digdir/designsystemet/releases/tag/v1.19.0) and [v1.19.1 release notes](https://github.com/digdir/designsystemet/releases/tag/v1.19.1).

## 0.2.0

### Minor Changes

- 8555cfc: Upgrade Digdir dependencies from 1.16.1 to 1.18.0 and migrate token source to the simplified color structure.

  Highlights:

  - Aligns token config with Digdir's new unified color model (main/support merged into color).
  - Updates generated SSB theme artifacts to match Digdir 1.18 token pipeline.
  - Includes upstream component/style improvements from Digdir 1.17 and 1.18.

  References:

  - https://github.com/digdir/designsystemet/releases/tag/v1.17.0
  - https://github.com/digdir/designsystemet/releases/tag/v1.18.0
  - https://designsystemet.no/en/blog/migrate-simpler-color

## 0.1.0

### Minor Changes

- Release 0.1.0 for @statisticsnorway/design-css and @statisticsnorway/design-react.

### Patch Changes

- 1ae665a: Update Digdir dependencies to latest 1.16.x versions.

  - `@digdir/designsystemet-react` -> `^1.16.1`
  - `@digdir/designsystemet-types` -> `^1.16.1`
  - `@digdir/designsystemet-css` -> `^1.16.1`
