# Changelog

All notable changes to the "42header" extension will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

> **Note:** This is a maintained fork of the [original extension by kube](https://github.com/kube/vscode-42header).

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

## [0.42.7] - Previous Release

### Features
- Insert 42 header in files
- Automatic header update on save
- Configurable username and email
- Support for multiple programming languages
