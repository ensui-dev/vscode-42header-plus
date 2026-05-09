# Publishing Guide

How to publish this extension to the **VS Code Marketplace** and the **Open VSX Registry**.

The extension's marketplace ID is `ensui-dev.42header-multicampus`.

## Overview

The same `.vsix` package gets uploaded to two registries:

| Registry | Used by | CLI tool | Account needed |
|---|---|---|---|
| VS Code Marketplace | VS Code, Cursor (defaults) | `vsce` | Azure DevOps + Microsoft Partner Publisher |
| Open VSX Registry | VSCodium, code-server, Gitpod, Theia, Cursor (some configs) | `ovsx` | Eclipse Foundation account |

The build pipeline uses **esbuild** to bundle `src/extension.ts` and its only runtime dependency (`moment`) into a single `dist/extension.js`. The `vsce:prepublish` hook runs the bundle automatically, so `vsce package` and `vsce publish` are sufficient — you do not need to compile manually.

---

## Step 1 — Tooling

Both `@vscode/vsce` and `ovsx` are listed as `devDependencies`, so a normal `npm install` provides them. Run them via `npx`:

```bash
npx vsce --version
npx ovsx --version
```

The repo uses `npm` exclusively (no `yarn.lock`), so `vsce` and `ovsx` invoke npm directly without extra flags.

---

## Step 2 — Pre-flight: package locally first

Before touching either marketplace, verify the package builds clean:

```bash
cd /home/ensui/vscode-42header-plus
npm install
npx vsce package
```

This produces `42header-multicampus-<version>.vsix` (~138 KB at the time of writing).

Verify:

- **Bundled size is small** — should be under 200 KB. If it balloons, `node_modules/**` is no longer being excluded, or a new runtime dep was added that bypasses the bundler.
- **File list is short** — run `npx vsce ls` and confirm you see only: `package.json`, `README.md`, `LICENSE`, `CHANGELOG.md`, `42.png`, `dist/extension.js`.
- **Test-install locally**: `code --install-extension ./42header-multicampus-<version>.vsix`. Open a file, press `Ctrl+Alt+H` (or `Cmd+Alt+H` on macOS), save, and confirm the header inserts and updates. Check Settings → search `42header` → confirm the campus dropdown appears.

> **Note:** `package.json` declares `"engines": { "vscode": "^1.6.0" }`, which is from 2016. Both marketplaces accept it, but consider raising it to a more realistic floor (e.g. `^1.74.0`) the next time you bump the engine API.

---

## Step 3 — VS Code Marketplace publishing

Microsoft requires an Azure DevOps Personal Access Token (PAT).

### 3a. Create an Azure DevOps organization

1. Go to https://dev.azure.com and sign in with a Microsoft account.
2. Create an organization (any name — it is not user-visible).

### 3b. Create a Personal Access Token (PAT)

1. In Azure DevOps: click your profile (top right) → **Personal access tokens**.
2. Click **New Token**:
   - **Name:** `vsce-publish`
   - **Organization:** select **All accessible organizations** (critical — scoping to a single org causes confusing 401s on publish).
   - **Expiration:** up to 1 year.
   - **Scopes:** click **Custom defined**, then under **Marketplace** check **Manage**.
3. Copy the token immediately — it cannot be viewed again.

### 3c. Create / verify the Marketplace publisher

The `publisher` field in `package.json` (`ensui-dev`) must match an existing publisher on the marketplace.

1. Go to https://marketplace.visualstudio.com/manage and sign in with the same Microsoft account.
2. If `ensui-dev` already exists from your previous publish, you are set. If not, create it with **ID exactly `ensui-dev`**.

### 3d. Log in and publish

```bash
npx vsce login ensui-dev
# paste the PAT when prompted

npx vsce publish
```

`vsce publish` re-runs the bundle, re-packages, and uploads. Within a few minutes the extension appears at:

```
https://marketplace.visualstudio.com/items?itemName=ensui-dev.42header-multicampus
```

For subsequent versions, bump and publish in one step:

```bash
npx vsce publish patch   # or minor / major
```

---

## Step 4 — Open VSX publishing

Simpler than the Microsoft side.

### 4a. Sign in and create a namespace

1. Go to https://open-vsx.org and click **Log in** (Eclipse Foundation account, auths via GitHub).
2. Sign the Eclipse Publisher Agreement when prompted (one-time).
3. Generate an access token: profile → **Tokens** → **Generate New Token**. Copy it.
4. If you have not already, create the `ensui-dev` namespace:

```bash
npx ovsx create-namespace ensui-dev -p <YOUR_OPEN_VSX_TOKEN>
```

### 4b. Publish

Reuse the `.vsix` from Step 2:

```bash
npx ovsx publish 42header-multicampus-<version>.vsix -p <YOUR_OPEN_VSX_TOKEN>
```

It will appear at:

```
https://open-vsx.org/extension/ensui-dev/42header-multicampus
```

---

## Step 5 — Save tokens for future releases

Store both tokens in a password manager or shell environment. Common pattern:

```bash
# in ~/.zshrc (or use a secret manager)
export VSCE_PAT="..."        # used automatically by vsce
export OVSX_PAT="..."        # used by ovsx -p $OVSX_PAT
```

With `VSCE_PAT` set, `vsce publish` skips the login prompt.

---

## Release checklist

For each new release:

1. Update `version` in `package.json` (continue the `0.42.x` scheme).
2. Update `CHANGELOG.md`.
3. Commit and tag: `git tag v<version> && git push --tags`.
4. `npx vsce package` and smoke-test the `.vsix` locally per Step 2.
5. `npx vsce publish` (VS Code Marketplace).
6. `npx ovsx publish 42header-multicampus-<version>.vsix -p $OVSX_PAT` (Open VSX).
7. Verify both listings load and version matches.

---

## Background: the May 2026 rename

The extension was previously published as `ensui-dev.42header-plus`. In Feb 2026 the VS Marketplace team unpublished it citing four impersonation concerns vs. the upstream `kube.42header`: same icon, similar name, same description, identical README content. After addressing all four, an attempted re-publish under the original ID returned:

```
ERROR  The extension '42header-plus' already exists in the Marketplace.
       Please use a different 'name' in the package.json file
```

The `42header-plus` name is reserved/locked once a takedown lands — the marketplace will not allow re-publish under the same ID. The extension was renamed to `42header-multicampus` and re-launched. If you ever face the same situation, expect to either rename or contact `vsmagent@microsoft.com` and request the original ID be unlocked (slower, not always granted).
