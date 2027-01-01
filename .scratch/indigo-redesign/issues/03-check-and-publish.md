# Check and publish to alpha

Type: task
Status: resolved
Blocked by: 01, 02

Serve the build from `/portfolio/alpha/`, because missing files only show up there.

## Done when

- No failed requests, console errors or sideways scroll at 320, 390, 768, 1100, 1101, 1440 and 1920px.
- Journey photos line up and no face is cut off at each of those widths.
- The lightbox, keyboard focus, 404 page, tab icon and share image have been looked at.
- A print preview shows the roles in one column, black on white.
- Committed with `.scratch/indigo-redesign/` and its updated statuses, but without `docs/redesign/mockups/colour-concepts/`, then pushed to `alpha` only.
- The GitHub Action passes and https://mdasifinit.github.io/portfolio/alpha/ shows the new design.
- https://mdasifinit.github.io/portfolio/ is unchanged.

## Comments

Published to `/portfolio/alpha/` on 1 January 2027 in `2169d42`. The live files match the local build, and `/portfolio/` is unchanged.
