# katrushenkov.github.io

Personal blog built with [Hugo](https://gohugo.io) and the
[hello-friend-ai](https://github.com/mehdilaruelle/hugo-theme-hello-friend-ai)
theme. The theme is tracked as a Git submodule at `themes/hello-friend-ng` to
preserve the existing site paths.

Website: <https://katrushenkov.github.io/>

## Requirements

- Hugo Extended `0.171.0`
- Dart Sass `1.105.1`

The CI workflow pins both versions in `.github/workflows/deploy.yml`. Install
the matching Hugo Extended binary and make the Dart Sass executable available
on `PATH`.

## Getting started

```bash
git clone --recurse-submodules git@github.com:katrushenkov/katrushenkov.github.io.git
cd katrushenkov.github.io
```

For an existing checkout, initialize the theme submodule with:

```bash
git submodule update --init --recursive
```

## Local development

```bash
hugo server       # http://localhost:1313, drafts hidden
hugo server -D    # include draft pages
```

## Creating a post

```bash
hugo new content posts/YYYYMMDD-slug.md
hugo new content blog/YYYYMMDD-slug.md
```

Front matter templates live in `archetypes/`. A post URL follows its content
path. For example, `content/posts/linux/20210320-post.md` becomes
`/posts/linux/20210320-post/`.

Markdown images are processed by
`layouts/_default/_markup/render-image.html`. Page bundles are recommended.
Place an `index.md` beside the image files and reference them by filename.
Images from bundles or `assets/` receive responsive WebP variants at 480, 800,
and 1200 pixels, width and height attributes, and lazy loading. SVG, GIF,
external URLs, and files from `static/` are passed through unchanged.

## Site customizations

- The Tags page lists terms alphabetically without grouping them by year.
- Post lists use hover highlighting instead of dashed separators.
- Related Posts uses Hugo's related-content scoring and displays one block per
  article.
- The site uses the theme's default Inter font, including Cyrillic subsets.
- The theme's copy-code controls and language labels have small site-specific
  accessibility and interaction fixes.

Local layout and CSS overrides live under `layouts/` and `static/css/`.
`layouts/partials/head.html` keeps the site's metadata and asset pipeline
customizations while using the fork's partial templates.

## Deployment

Pushing to `main` starts GitHub Actions through
`.github/workflows/deploy.yml`. The workflow builds the site with
`hugo --minify` and publishes it to GitHub Pages.

To redeploy manually, open the **Actions** tab, select **Deploy Hugo site to
Pages**, and choose **Run workflow**.

Pull requests run an additional link-check build. Hugo writes that build to
`public-linkcheck/`, and Lychee checks the generated files locally. URLs that
are unavailable to crawlers are listed in `.lycheeignore`.

Renovate proposes updates to the pinned Hugo and Dart Sass versions.
Dependabot manages GitHub Actions and the theme submodule.

`public/`, `public-linkcheck/`, and `resources/_gen/` are generated artifacts
and are ignored by Git.

## Updating the theme

```bash
git submodule update --remote themes/hello-friend-ng
hugo server
git add themes/hello-friend-ng
git commit -m "Update theme"
```

After a theme update, compare the local overrides with the corresponding theme
files. The most significant overrides are:

- `layouts/partials/head.html`
- `layouts/partials/header.html`
- `layouts/partials/menu.html`
- `layouts/partials/social-icons.html`
- `layouts/partials/theme-toggle-icon.html`
- `layouts/partials/pagination-single.html`
- `layouts/partials/related.html`

The module mounts omit the theme's unused language flags and flag stylesheet.
The theme's Inter font files remain mounted because they are the site's default
font.
