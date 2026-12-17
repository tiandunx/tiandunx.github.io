# Shuo Wang’s academic homepage

https://tiandunx.github.io/

Built with the official [AcademicPages](https://github.com/academicpages/academicpages.github.io)
Jekyll template. See `UPSTREAM.md` for the imported version and local overrides.

## Content and appearance

- `index.html`: homepage biography, research interests, awards, and service; uses the official `single` layout.
- `_config.yml`: author profile, site URL, base path, and Jekyll configuration.
- `_data/profile.yml`: 24+ Publications / 1470+ Citations / 🏆 4 Championship Titles / 3.6k+ GitHub Stars.
- `_data/repositories.yml`: cider (362), InfoBatch (351), Mano-P (2.9k), using the owner-provided star snapshots.
- `_data/news.yml`: the five approved news entries.
- `_data/navigation.yml`: navigation, including the full Google Scholar publication list.
- `assets/css/site.css`: black theme and personal component styling.
- `assets/js/site-init.js`: default black appearance; the official script controls theme switching.
- `images/shuo_wang.jpg`: profile photograph.

The homepage has no Earlier news disclosure or Selected Publications section.
Unused legacy Bootstrap resources, the old publication-list page, and old paper
thumbnails have been removed.
CV links are omitted from navigation, the sidebar, the footer, and the sitemap.
Open Source follows Awards & Competitions and precedes Academic Service.
Email links use `tiandu.ws@qq.com`. The visitor map loads only when opened. There are no sample biographies, papers,
posts, or teaching entries from the template.

## Local preview

Requires Ruby 3.3 (or another Ruby supported by Jekyll 4.4) and Node.js.

```sh
bundle install
npm install
npm run build:js
bundle exec jekyll serve --url http://127.0.0.1 --host 127.0.0.1 --destination /Users/ws/codex/tiandunx_homepage_redesign/site_preview --disable-disk-cache
```

Open http://127.0.0.1:4000/. Plain `python -m http.server` does not render the
Jekyll source; use Jekyll or serve the external build directory.
Local build output is kept outside this repository; no `_site` or `_site_preview`
directory needs to be committed.

## GitHub Pages

`.github/workflows/jekyll.yml` builds and deploys the site on pushes to main.
In repository Settings → Pages, choose **GitHub Actions** as the build source.
The official Jekyll 4 template is built by this workflow rather than GitHub's
older branch-based Jekyll builder. This local migration does not push or deploy.

## Template updates

Use the upstream commit and file hashes in `.template-upstream.json` to compare
new official versions. Preserve the personal overrides listed in `UPSTREAM.md`.
Template licensing is retained in `LICENSE` and `THIRD_PARTY_NOTICES.md`.
