# Repository Rename Guide: vscode-42header → vscode-42header-plus

This guide covers all steps needed to complete the repository rename and set up proper CI/CD integration.

## ✅ Completed Changes in Code

All code references have been updated:
- Package name: `42header` → `42header-plus`
- Display name: `42 Header` → `42 Header+`
- Publisher: `kube` → `MarioLJFerreira`
- Extension ID: `kube.42header` → `MarioLJFerreira.42header-plus`
- All GitHub URLs updated to: `https://github.com/MarioLJFerreira/vscode-42header-plus`
- Version: `0.42.10` (maintaining 0.42.x scheme)

## 📋 Required GitHub Repository Tasks

### 1. Rename the Repository

1. Go to your repository: https://github.com/MarioLJFerreira/vscode-42header
2. Click on **Settings** (gear icon)
3. Scroll to the **Repository name** section
4. Change name from `vscode-42header` to `vscode-42header-plus`
5. Click **Rename**

⚠️ **Note**: GitHub will automatically set up redirects from the old URL

### 2. Update Repository Description

In Settings → General:
- **Description**: `Enhanced 42 Header extension for VSCode with campus selection, customizable keybindings, and comprehensive testing`
- **Topics/Tags**: Add tags like:
  - `vscode-extension`
  - `42`
  - `header`
  - `school-42`
  - `42-network`
  - `testing`
  - `ci-cd`

### 3. Update Local Git Remote

After renaming on GitHub, update your local repository:

```bash
cd /home/salty/Documents/vscode-42header
git remote set-url origin https://github.com/MarioLJFerreira/vscode-42header-plus.git

# Verify the change
git remote -v
```

**Optional**: Rename your local directory too:
```bash
cd /home/salty/Documents
mv vscode-42header vscode-42header-plus
cd vscode-42header-plus
```

## 🔧 CI/CD Integration Setup

### Branch Protection Rules

1. Go to **Settings** → **Branches**
2. Click **Add rule** under "Branch protection rules"
3. Branch name pattern: `master` (or `main`)
4. Enable the following:

#### ✅ Required Settings:
- ☑️ **Require a pull request before merging**
  - ☑️ Require approvals: `1`
  - ☑️ Dismiss stale pull request approvals when new commits are pushed
  - ☑️ Require review from Code Owners (optional)

- ☑️ **Require status checks to pass before merging**
  - ☑️ Require branches to be up to date before merging
  - **Add required status checks** (after first CI run):
    - `test (ubuntu-latest, 18.x)`
    - `test (ubuntu-latest, 20.x)`
    - `test (windows-latest, 18.x)`
    - `test (windows-latest, 20.x)`
    - `test (macos-latest, 18.x)`
    - `test (macos-latest, 20.x)`
    - `lint-and-format`
    - `security`

- ☑️ **Require conversation resolution before merging**

- ☑️ **Do not allow bypassing the above settings**

5. Click **Create** or **Save changes**

### Auto-Merge Settings (Optional)

1. Go to **Settings** → **General**
2. Scroll to **Pull Requests**
3. Enable:
   - ☑️ **Allow auto-merge**
   - ☑️ **Automatically delete head branches**

### GitHub Actions Permissions

1. Go to **Settings** → **Actions** → **General**
2. Under **Actions permissions**:
   - ☑️ **Allow all actions and reusable workflows**

3. Under **Workflow permissions**:
   - ☑️ **Read and write permissions**
   - ☑️ **Allow GitHub Actions to create and approve pull requests**

4. Click **Save**

### Secrets Configuration (If Needed)

If you plan to publish the extension automatically:

1. Go to **Settings** → **Secrets and variables** → **Actions**
2. Click **New repository secret**
3. Add secrets like:
   - `VSCODE_MARKETPLACE_TOKEN` (if publishing to marketplace)
   - Any other CI/CD secrets

## 📊 Verify CI/CD is Working

After setup:

1. **Push the rename changes**:
   ```bash
   git add -A
   git commit -m "Rename project to 42 Header+ (vscode-42header-plus)"
   git push
   ```

2. **Check GitHub Actions**:
   - Go to **Actions** tab
   - Verify workflows are running
   - All jobs should pass ✅

3. **Test with a PR**:
   ```bash
   git checkout -b test-ci
   echo "# Test" >> TEST.md
   git add TEST.md
   git commit -m "test: verify CI/CD pipeline"
   git push -u origin test-ci
   ```
   - Create PR on GitHub
   - Verify all checks run
   - Verify branch protection prevents merge if checks fail
   - Delete test branch after verification

## 🛡️ Repository Security Settings

### Recommended Security Settings

1. Go to **Settings** → **Code security and analysis**
2. Enable:
   - ☑️ **Dependency graph**
   - ☑️ **Dependabot alerts**
   - ☑️ **Dependabot security updates**
   - ☑️ **Grouped security updates** (optional)

### Code Scanning

1. Go to **Security** → **Code scanning**
2. Click **Set up code scanning**
3. Choose **CodeQL Analysis**
4. Commit the workflow file

## 📝 Post-Rename Checklist

- [ ] Repository renamed on GitHub
- [ ] Local git remote updated
- [ ] Branch protection rules configured
- [ ] Required status checks added
- [ ] GitHub Actions permissions set
- [ ] Security features enabled
- [ ] First CI/CD run successful
- [ ] Test PR created and merged successfully
- [ ] All URLs in code point to new repo
- [ ] Documentation updated

## 🎯 CI/CD Workflow Features

Your CI/CD pipeline now includes:

### Automated Testing
- ✅ Multi-OS: Ubuntu, Windows, macOS
- ✅ Multi-Node: 18.x, 20.x
- ✅ Unit + Integration tests
- ✅ 12 test matrix combinations

### Code Quality
- ✅ TypeScript linting
- ✅ Type checking
- ✅ Build verification

### Security
- ✅ npm audit (moderate level)
- ✅ Dependency scanning
- ✅ Security updates via Dependabot

### Pull Request Workflow
1. Developer creates PR
2. CI automatically runs all tests
3. Status checks must pass
4. Code review required
5. Merge only if all checks pass

## 🚀 Publishing to VS Code Marketplace (Future)

When ready to publish:

1. Get Personal Access Token from https://dev.azure.com
2. Install vsce: `npm install -g @vscode/vsce`
3. Package: `vsce package`
4. Publish: `vsce publish`

Or add to CI/CD with automatic publishing on release tags.

## 📞 Support

- Issues: https://github.com/MarioLJFerreira/vscode-42header-plus/issues
- PRs: https://github.com/MarioLJFerreira/vscode-42header-plus/pulls
- Discussions: https://github.com/MarioLJFerreira/vscode-42header-plus/discussions (if enabled)

---

**Version**: 0.42.10
**Last Updated**: 2025-10-11
