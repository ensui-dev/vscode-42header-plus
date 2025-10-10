# Changelog

All notable changes to the "42 Header+" extension will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

> **Note:** This is an enhanced fork of the [original 42 Header extension by kube](https://github.com/kube/vscode-42header).

## [0.42.10] - 2025-10-11

### Changed
- **Project Renamed**: "42header" → "42 Header+" (package: `42header-plus`)
  - New repository: https://github.com/MarioLJFerreira/vscode-42header-plus
  - New publisher: MarioLJFerreira
  - Extension ID: `MarioLJFerreira.42header-plus`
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
