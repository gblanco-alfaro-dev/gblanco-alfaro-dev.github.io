# gblanco-alfaro-dev.github.io

Public pages for my games and projects, served by GitHub Pages at <https://gblanco-alfaro-dev.github.io/>.

**Everything in this repository is public.** Never add credentials, internal notes or agreements from third parties.

## Layout

- `index.html`: the homepage. Add one `<article class="project">` per new project.
- `style.css`: the shared layout and the neutral theme, used by all pages.
- One folder per game or project (`ultimus/`), with its own `index.html`, `privacy.html` and, if it needs one, `eula.html`.
- `ultimus/theme.css`: the project's own look. Its pages load it after `style.css`, and it overrides the variables at the top of that file. A project without a theme keeps the neutral one.
- `ultimus/img/`: web-sized copies of the game's art.
- `lang.js`: the English / Spanish switcher, loaded by every page.
- `.nojekyll`: the pages are plain HTML, served as they are.

Store pages and games link to these URLs, so **don't rename or move a published page**.

## Editing a page

Preview locally with `python -m http.server` from this folder, then open <http://localhost:8000/>. Set the "Last updated" date when the meaning of a text changes, and push to `main` to publish.

The header and footer are repeated in every page, so change them in all of them.

## Languages

Write every visible text twice, side by side: `<span lang="en">...</span><span lang="es">...</span>` (or two blocks with `lang`). Image descriptions use `data-en-alt` and `data-es-alt`, page titles `data-en` and `data-es` on `<title>`. Add `?lang=es` to any address to link to the Spanish version.

The privacy policy and license exist in English only: their `<article>` has `data-always`, so it shows in both languages.
