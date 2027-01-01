# Portfolio

Md Asif's personal site: one page about where he started, what he builds and where he speaks. It is a static Next.js export on GitHub Pages.

- Live: https://mdasifinit.github.io/portfolio/
- Preview: https://mdasifinit.github.io/portfolio/alpha/

## Run it

You need Node 20.9 or later and Yarn 1.

```bash
cd frontend
yarn install --frozen-lockfile
yarn dev      # http://localhost:3000
yarn test     # flower counts and certification expiry
yarn build    # writes frontend/out/
```

To check the build the way GitHub Pages serves it, set the base path and serve `out/` from that path:

```bash
NEXT_PUBLIC_BASE_PATH=/portfolio/alpha yarn build
```

## Change the content

- All facts and copy live in `frontend/content/site.js`.
- Photos live in `frontend/photos/`. The repo is public, so only add photos that are cropped, have badges blurred and have their metadata removed.
- Words with a fixed meaning here, such as Role and Garland, are in `GLOSSARY.md`.

Flower counts and expired certifications are worked out when the site is built. Rebuild after a certification expires, or it stays on the live page. The next expiries are 18 and 24 March 2027.

## Deploy

`.github/workflows/deploy.yml` builds on every push and commits the result to `gh-pages`.

| Branch | Goes to |
| --- | --- |
| `alpha` | `/portfolio/alpha/` |
| `main` | `/portfolio/`, the live site |

You can rebuild without a commit by running the workflow by hand from the Actions tab.
