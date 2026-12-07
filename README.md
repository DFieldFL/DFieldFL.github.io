# Brandon Groves Blog

Source for [dfieldfl.com](https://dfieldfl.com), a blog about software and electronics. Built with [Jekyll](https://jekyllrb.com) and published by GitHub Pages.

## Writing a post

1. Add `_posts/YYYY-MM-DD-short-name.markdown` with front matter:

   ```yaml
   ---
   layout: post
   title:  "Post Title"
   date:   2026-12-06 12:00:00
   categories: Chrome Extension
   ---
   ```

   The categories become the start of the post's URL, for example `/chrome/extension/2026/12/06/short-name.html`. A post dated in the future is skipped by any build that runs before that date.
2. Put images in `assets/images/`, named `YYYY-MM-DD-short-name-description.png`, and link them as `/assets/images/...`.

## Previewing locally

Needs Ruby and Bundler. The `Gemfile` pins the same Jekyll version GitHub Pages uses.

```sh
bundle install
bundle exec jekyll serve   # http://localhost:4000
```

## Publishing

Make changes on a branch and open a pull request against `master`. Merge to `master`. GitHub Pages rebuilds the site within a minute or two; check the **Actions** tab if a change doesn't appear.

- Custom domain: `CNAME`, served through Cloudflare (which also provides the site's analytics).
- Site settings: `_config.yml`. Page templates: `_layouts/` and `_includes/`. Styles: `assets/css/`.

## Credits

Theme based on [Kasper](https://github.com/rosario/kasper), a Jekyll port of Ghost's Casper theme (MIT, see `LICENSE.txt`).
