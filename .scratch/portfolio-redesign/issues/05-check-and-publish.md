# Check and publish to alpha

Type: task
Status: resolved
Blocked by: 04

Build with `NEXT_PUBLIC_BASE_PATH=/portfolio/alpha` and serve it from that path, because missing images only show up there.

Ask Gemini Neon (Medium) to review the finished diff and screenshots against the spec. Fix what it finds.

## Done when

- No failed requests or console errors at 320, 390, 768, 1440 and 1920px, and no sideways scroll.
- Every outbound link opens. Check the Microsoft credential links in a browser, since they return 200 even when a credential is missing.
- Photos checked at full size: no readable badges, no "Internal" marking, no students, and no readable text on laptop screens.
- Committed to `alpha`, pushed, the GitHub Action passes, and https://mdasifinit.github.io/portfolio/alpha/ shows the new site with its photos.
- `https://mdasifinit.github.io/portfolio/` is unchanged.

## Comments

Published to `/portfolio/alpha/` on 1 January 2027. LinkedIn blocks automated browsers, so its link still needs a check by hand.
