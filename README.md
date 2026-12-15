# OpenSecond · Architecture & Research

The source of [opensecond.github.io](https://opensecond.github.io/): explainers for every crate in the three OpenSecond
Rust workspaces, and one shared glossary.

| Pillar | Repository | Explainers |
| --- | --- | --- |
| Cognition | [opensecond/cognition](https://github.com/opensecond/cognition) | [/cognition/](https://opensecond.github.io/cognition/) |
| Runtime | [opensecond/runtime](https://github.com/opensecond/runtime) | [/runtime/](https://opensecond.github.io/runtime/) |
| Connectors | [opensecond/connectors](https://github.com/opensecond/connectors) | [/connectors/](https://opensecond.github.io/connectors/) |

The glossary lives at [/glossary/](https://opensecond.github.io/glossary/) and as JSON at
[/glossary.json](https://opensecond.github.io/glossary.json). The product itself is
[opensecond/opensecond](https://github.com/opensecond/opensecond).

## Layout

```text
src/content/modules/<pillar>/<module>.mdx   one explainer per crate (MDX, KaTeX math, Mermaid diagrams)
src/content/glossary/<term>.yaml            one glossary term, tagged with the pillars that use it
src/data/pillars.ts                         pillar intros, crate lists and reading order
src/pages/                                  routes: /, /<pillar>/, /<pillar>/<module>/, /glossary/
```

A `<Term id="…">` in an explainer opens that term's card in place; the id must exist in `src/content/glossary/`, and
the build fails if it doesn't.

## Build

Node 22.23.4 or later.

```sh
npm ci
npx playwright install chromium   # Mermaid renders to inline SVG at build time
npm run check                     # astro check: 0 errors, 0 warnings
npm run build                     # static site in dist/
npm run preview
```

Every push to `main` builds and deploys through GitHub Actions (`.github/workflows/pages.yml`).

## Licence

Dual-licensed under either of [MIT](LICENSE-MIT) or [Apache-2.0](LICENSE-APACHE), at your option.
