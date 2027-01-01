# Add content and photos

Type: task
Status: ready-for-agent
Blocked by: 01

Put every fact from the spec in `frontend/content/site.js`. Copy the photos the page uses from `docs/redesign/photos/` to `frontend/photos/`. Leave the originals, because the mockup links to them. They are already within the size limit.

Calculate the flower count from each role's start and end month. The current role ends at the build date. Hide certifications that have expired at build time.

## Done when

- A small `node --test` file checks the flower counts 6, 5, 17 and 20, a current role built in January 2027 giving 3, and AI-102 showing on 24 March 2027 but not on 25 March 2027.
- Private projects have no URL field.
