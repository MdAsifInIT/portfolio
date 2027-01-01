# Fix the photo blurs

Type: task
Status: resolved
Blocked by: 01

Follow "Photos" in `../spec.md`. Un-blur the three named photos and smooth the blur on `hackathon-desk`, all in `frontend/src/assets/photos/`.

## Done when

- The three photos match their originals, with the same size and framing as the blurred files they replace.
- No name, employee number or other personal detail is readable at full size, in the built images or the lightbox. If one is, keep the blur on that photo and tell Asif.
- No metadata in the new files. `yarn test`, `yarn build` and `yarn verify` pass.
- The `hackathon-desk` screen looks smoothly out of focus and is still unreadable.
- No other photo has changed, and nothing from `~/Pictures/portfolio-originals/` is committed unprocessed.

## Comments

The `aarohan-group` crop is left 0, not left 30 as the spec first said. Left 0 is how the file it replaces was framed.
