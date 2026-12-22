# decandido.github.io

Personal website of Dr.-Ing. Oliver De Candido at <https://de-candido.com>, built with
Jekyll and deployed by Cloudflare Pages from this repository.

Cloudflare Pages settings: build command `bundle exec jekyll build`, build output
directory `_site`. Ruby comes from `.ruby-version`; gems are pinned in `Gemfile.lock`.

## Editing content

Most content lives in YAML files in `_data/`:

| File | What it controls |
| --- | --- |
| `updates.yml` | The "Updates" box on the home page (new book, new role, new paper); newest first |
| `pillars.yml` | The three "What I do" cards on the home page |
| `stats.yml` | Key numbers under the home page hero |
| `experience.yml`, `management.yml`, `education.yml` | Experience page |
| `research_themes.yml`, `publications.yml`, `reviewing.yml` | Research page |
| `facilitation.yml` | Teaching & Facilitation page |

The current job title is `role` / `org` / `org_url` in `_config.yml`.

## Writing an essay

1. Copy `_drafts/example-essay.md` to `_posts/YYYY-MM-DD-short-slug.md`.
2. Set `title`, `description` and `tags` in the front matter and write in Markdown.
3. Commit and push. The essay appears at `/essays/short-slug/`, on the home page
   and in the RSS feed (`/feed.xml`).

## Local preview

```sh
bundle install
bundle exec jekyll serve   # http://localhost:4000
```

Use `bundle exec jekyll serve --drafts` to preview drafts.

## Credits

Fonts: [Inter](https://rsms.me/inter/) and [Source Serif 4](https://github.com/adobe-fonts/source-serif),
both under the SIL Open Font License 1.1, self-hosted in `assets/fonts/`.
Object-detection image © A. Rosebrock, CC BY-SA 4.0.
