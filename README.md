# gblanco-alfaro-dev.github.io

Public pages for my games and projects, served by GitHub Pages at <https://gblanco-alfaro-dev.github.io/>.

**Everything in this repository is public.** Never add credentials, internal notes or agreements from third parties.

## Layout

- One folder per game or project (`ultimus/`), with its own `index.html`, `privacy.html` and, if it needs one, `eula.html`.
- `index.html`: the list of projects. Add a line for each new one.
- `style.css`: shared by all pages.
- `.nojekyll`: the pages are plain HTML, served as they are.

Store pages and games link to these URLs, so **don't rename or move a published page**.

## Editing a page

Preview locally with `python -m http.server` from this folder, then open <http://localhost:8000/>. Set the "Last updated" date when the meaning of a text changes, and push to `main` to publish.
