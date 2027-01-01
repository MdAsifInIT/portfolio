# Clear the old site

Type: task
Status: ready-for-agent
Blocked by: none

Delete `backend/` and everything in `frontend/` except the files the new app reuses. Start a minimal Next.js app with pinned versions and a fresh lockfile.

Update the README to describe the new site: how to run it, where content lives, how it deploys.

## Done when

- `yarn install --frozen-lockfile && yarn build` passes in `frontend/` and writes `frontend/out/`.
- No old component, mock data, testimonial or stock image remains.
- `.github/workflows/deploy.yml` still matches the folder layout and its Node version suits the pinned Next.js.
