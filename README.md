# Portfolio

Md Asif's personal site: one page about where he started, what he builds and where he speaks. It is a static Astro export on GitHub Pages.

- Live: https://mdasifinit.github.io/portfolio/
- Preview: https://mdasifinit.github.io/portfolio/alpha/

## Run it

You need Node 22.23.4 or later (Node 24 LTS recommended) and Yarn 1.

```bash
cd frontend
yarn install --frozen-lockfile
yarn dev      # http://localhost:4321
yarn test     # flower counts and certification expiry
yarn build    # writes frontend/out/
yarn verify   # checks built output for metadata, CSP, links and budgets
```

To check the build the way GitHub Pages serves it, set the base path and serve `out/` from that path:

```bash
NEXT_PUBLIC_BASE_PATH=/portfolio/alpha yarn build
NEXT_PUBLIC_BASE_PATH=/portfolio/alpha yarn verify
```

## Change the content

- All facts and copy live in `frontend/content/site.js`.
- Photos live in `frontend/src/assets/photos/`. The repo is public, so only add photos that are cropped, have badges blurred and have their metadata removed.
- Words with a fixed meaning here, such as Role and Garland, are in `GLOSSARY.md`.

Flower counts and expired certifications are worked out when the site is built. The next expiries are 18 and 24 March 2027, followed by 11 July 2027.

## Deploy

`.github/workflows/deploy.yml` runs `yarn audit --level high`, `yarn test`, `yarn build`, and `yarn verify` on every push, then commits the result to `gh-pages`. It also runs on a schedule (`0 0 1,19,25 * *` UTC) so current-role flower counts and certification expiries stay up to date automatically.

| Branch | Goes to |
| --- | --- |
| `alpha` | `/portfolio/alpha/` |
| `main` | `/portfolio/`, the live site |

You can also rebuild without a commit by running the workflow by hand from the Actions tab.
