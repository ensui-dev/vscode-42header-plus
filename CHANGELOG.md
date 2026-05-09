# Changelog

All notable changes to the "42 Header+" extension will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

> **Note:** This is an enhanced fork of the [original 42 Header extension by kube](https://github.com/kube/vscode-42header).

## [0.42.16] - 2026-05-09

### Changed
- **Extension ID renamed** from `ensui-dev.42header-plus` to `ensui-dev.42header-multicampus`. The original ID is locked by the marketplace following an impersonation-policy takedown, so the fork is being relaunched under a new ID. Existing users will need to install the new ID; uninstall the old one if it lingers in your editor.
- **Marketplace identity**: Display name is now "42 Header Multi-Campus (Community Fork)" with a rewritten description that opens with "Community-maintained fork of vscode-42header by kube".
- **README**: Restructured to lead with a fork notice, list the specific additions over upstream, and include a side-by-side feature comparison. Addresses VS Marketplace feedback regarding differentiation from the original extension.
- **Icon**: Replaced with a distinct image (was previously identical to upstream).
- **`.vscodeignore`**: Now excludes `.github/`, contributor docs, `test.c`, and `node_modules/` entirely.
- **Build pipeline**: Switched the production build to `esbuild`, which bundles `src/extension.ts` and its only runtime dependency (`moment`) into a single `dist/extension.js`. The published `.vsix` is now ~138 KB (down from ~75 MB / 9,976 files). `tsc` is retained for the test build.
- **Dev tooling cleanup**: Moved `@vscode/vsce` and `ovsx` from `dependencies` to `devDependencies` — they are publish-time tools, not runtime deps.
- **Removed `yarn.lock`**: The project now uses `npm` exclusively. Removing the stale `yarn.lock` avoids `vsce` falsely auto-detecting yarn (which would require a `--no-yarn` flag on every publish command).

## [0.42.15] - 2025-10-11

### Performance
- **Activation Event Optimization**: Changed from `*` to `onStartupFinished`
  - Significantly improves VSCode startup performance
  - No longer blocks VSCode startup
  - Still maintains full functionality including auto-update on save
  - Follows VSCode best practices for extension activation

## [0.42.14] - 2025-10-11

### Security
- **Dependency Update**: Updated moment.js from 2.17.1 to 2.30.1
  - Fixed RegExp Denial of Service vulnerability (GHSA-446m-mv8f-q348)
  - Fixed Path Traversal vulnerability (GHSA-8hfj-j24r-96c4)

## [0.42.13] - 2025-10-11

### Changed
- **Display Name Update**: Changed to "42 Header Plus (Enhanced)" to comply with VSCode Marketplace naming requirements
- **Header Template Alignment**: Improved whitespace alignment in header template for better visual consistency
  - Adjusted spacing between filename/author fields and alignment markers
  - Refined created/updated timestamp field alignment

### Fixed
- Fixed marketplace publishing conflicts with original extension

## [0.42.12] - 2025-10-11

### Added
- **Automated Publishing**: GitHub Actions workflow for VSCode Marketplace deployment
  - Automatic publishing on version tags
  - Automated .vsix package creation
  - GitHub releases integration

### Changed
- Enhanced package.json with marketplace metadata
  - Added keywords for better discoverability
  - Added gallery banner configuration
  - Improved description and categorization

## [0.42.11] - 2025-10-11

### Fixed
- Version consistency across repository
- Documentation updates for marketplace preparation

## [0.42.10] - 2025-10-11

### Changed
- **Project Renamed**: "42header" → "42 Header Plus" (package: `42header-plus`)
  - New repository: https://github.com/ensui-dev/vscode-42header-plus
  - New publisher: ensui-dev
  - Extension ID: `ensui-dev.42header-plus`
  - Enhanced branding to reflect additional features
  - Updated all documentation and URLs
  - **Note**: Version scheme remains 0.42.x to maintain consistency with original project

## [0.42.9] - 2025-10-11

### Added
- **Comprehensive Test Suite**: Added unit and integration tests with Mocha and Chai
  - Unit tests for header generation, parsing, and rendering
  - Integration tests for extension commands and configuration
  - Test coverage for all major functionality
- **CI/CD Pipeline**: GitHub Actions workflow for automated testing
  - Multi-platform testing (Linux, Windows, macOS)
  - Node.js 18.x and 20.x compatibility testing
  - Automated linting and security audits
- **Contribution Guidelines**: Added CONTRIBUTING.md with development guidelines
- **Issue Templates**: GitHub issue templates for bugs and feature requests
- **Pull Request Template**: Structured PR template for better collaboration

### Changed
- Updated TypeScript configuration for better compatibility
- Improved .gitignore with test and coverage directories
- Enhanced README with development and testing documentation

## [0.42.8] - 2025-10-11

### Added
- **Campus Selection**: New configuration option to select your 42 campus from a dropdown list of 35+ campuses worldwide
  - Automatically generates student email based on selected campus (e.g., `username@student.42lisboa.com`)
  - Supports all major 42 campuses including Portugal (Lisboa, Porto), France, Spain, Germany, Italy, Netherlands, and more
  - Email configuration can still override the automatic campus-based email
- **Change Keybinding Command**: New command "42 Header: Change Keybinding" that opens the keyboard shortcuts editor
  - Makes it easy for users to customize the header insertion shortcut
  - Accessible via Command Palette (F1)

### Changed
- Email configuration description updated to clarify it overrides campus-based email
- Improved email generation logic with campus support
- Updated repository URLs to point to fork
- Added fork attribution in README and LICENSE

## [0.42.7] - Previous Release

### Features
- Insert 42 header in files
- Automatic header update on save
- Configurable username and email
- Support for multiple programming languages
