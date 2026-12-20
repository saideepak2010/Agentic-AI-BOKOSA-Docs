---
title: GitHub Pages- Markdown Publishing and Automatic Deployment
permalink: /Topic-Labs/Topic-Labs-GitHub-Pages-Setup/
parent: /Topic-Labs/
---
# GitHub Pages: Markdown Publishing and Automatic Deployment

This guide sets up a readable documentation website at `https://YOUR_USERNAME.github.io/` and automatically deploys Markdown changes pushed to the `master` branch.

## 1. Create your `github.io` website

1. Sign in to [GitHub](https://github.com/).
2. Create a **public** repository named **`YOUR_USERNAME.github.io`**, replacing `YOUR_USERNAME` with your exact GitHub username. This special repository name gives you a user website at `https://YOUR_USERNAME.github.io/`. You do **not** need to buy or configure a domain.
3. Create or rename the default branch to **`master`**. The workflow below specifically watches `master`.
4. In **Settings → Pages → Build and deployment**, choose **GitHub Actions** as the source.

> Note: The `github.io` address is a GitHub-provided subdomain, not a custom domain that you register. Pages sites are publicly accessible; do not publish secrets.

### Recommended repository layout

```text
YOUR_USERNAME.github.io/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── _config.yml
├── index.md
└── docs/
    ├── introduction.md
    └── installation.md
```

### `_config.yml`

```yaml
title: My Documentation
description: Documentation published from Markdown
markdown: kramdown
theme: minima
```

### `index.md`

```markdown
---
layout: default
title: Home
---

# My Documentation

Welcome to my documentation website.

- [Introduction](./docs/introduction.html)
- [Installation](./docs/installation.html)
```

### `docs/introduction.md`

```markdown
---
layout: default
title: Introduction
---

# Introduction

This page is written in Markdown and published as readable HTML.

[Back to home](../)
```

### `docs/installation.md`

````markdown
---
layout: default
title: Installation
---

# Installation

## Requirements

- Git
- A GitHub account

## Example command

```bash
git --version
```

[Back to home](../)
````

The YAML front matter (`---` blocks) tells Jekyll to process these Markdown files as site pages.

## 2. Configure automatic deployment from `master`

Create **`.github/workflows/deploy.yml`**:

```yaml
name: Deploy Markdown site to GitHub Pages

on:
  push:
    branches:
      - master
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: github-pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Configure GitHub Pages
        uses: actions/configure-pages@v5

      - name: Build Markdown website with Jekyll
        uses: actions/jekyll-build-pages@v1
        with:
          source: ./
          destination: ./_site

      - name: Upload generated website
        uses: actions/upload-pages-artifact@v4
        with:
          path: ./_site

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

**What happens on every push to `master`:**

1. GitHub Actions checks out the repository.
2. Jekyll builds Markdown files into HTML under `_site/`.
3. The build is uploaded as a Pages artifact.
4. The deployment job publishes that artifact to GitHub Pages.

The `workflow_dispatch` trigger also lets you run the workflow manually from the **Actions** tab.

## 3. Push your files

If your repository is already cloned locally and `master` exists:

```bash
git add .
git commit -m "Set up Markdown documentation and Pages deployment"
git push origin master
```

If starting from a new local repository, initialize Git, set the branch to `master`, connect your GitHub remote, then push:

```bash
git init
git branch -M master
git remote add origin https://github.com/YOUR_USERNAME/YOUR_USERNAME.github.io.git
git add .
git commit -m "Initial documentation website"
git push -u origin master
```

Replace `YOUR_USERNAME` before running. Configure Git authentication and your commit identity as needed.

## 4. Verify publication

1. Open the repository's **Actions** tab.
2. Open the **Deploy Markdown site to GitHub Pages** workflow and confirm both `build` and `deploy` succeed.
3. Visit `https://YOUR_USERNAME.github.io/`.
4. Visit `https://YOUR_USERNAME.github.io/docs/introduction.html` and `https://YOUR_USERNAME.github.io/docs/installation.html`.
5. Edit an `.md` file, commit, and push to `master`; confirm the workflow runs again and the published page reflects the change.

## 5. Troubleshooting

- **Workflow did not start:** Verify the pushed branch is named `master`, not `main`, and that `.github/workflows/deploy.yml` is committed.
- **404 page:** Verify the repository is named exactly `YOUR_USERNAME.github.io`, Pages source is set to **GitHub Actions**, and the deploy job succeeded.
- **Markdown appears unformatted or page missing:** Include YAML front matter and verify links use the generated `.html` URLs.
- **Deployment permission error:** Verify the workflow has `pages: write` and `id-token: write`, and check repository Actions and environment permissions.
- **Jekyll build error:** Check the `build` job logs and validate `_config.yml` indentation and page front matter.

## References

- [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
- [GitHub Pages Markdown processing](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/setting-a-markdown-processor-for-your-github-pages-site-using-jekyll)
- [GitHub automatic deployment tutorial](https://docs.github.com/en/get-started/start-your-journey/deploying-your-website-automatically)
