# Indigo redesign

Status: final. Reviewed by Gemini 4 Neon (High) on 1 January 2027, except "Photos", which was added afterwards. Asif approved the build the same day.

Replaces the colours, garlands and some of the copy from `.scratch/portfolio-redesign/spec.md`. Everything that spec says about facts, privacy, private projects, links and the quality bar still applies unless this file changes it. That spec still describes Next.js in places. The site is Astro now, so follow the code.

Asif approved every decision below on 1 January 2027.

## Goal

The same page, looking more professional, for recruiters and hiring managers first and event organisers second. Someone outside HCLTech and outside IT packaging should understand every line.

## Non-goals

No new sections, animation, dark mode or JavaScript. No layout changes outside Journey. No change to `main`.

## Look

Picture: `docs/redesign/mockups/colour-concepts/1-indigo.jpg` (local only, do not commit). It still shows garlands and the old copy. This file wins where they differ.

| Token | Value | Used for |
| --- | --- | --- |
| `--indigo` | `#22337a` | Headings, button, rule, focus ring |
| `--indigo-deep` | `#18234f` | Talks section background |
| `--sky` | `#d9e2f2` | Header, hero, contact, 404, first screenshot panel, `theme-color` |
| `--sky-bright` | `#c6d5f7` | Headings, captions and focus ring on dark |
| `--sky-line` | `#aebbd8` | Project list rules |
| `--brick` | `#a63a2b` | Dates and code links |
| `--blush` | `#f3ddd6` | Second screenshot panel |
| `--ink` | `#171c30` | Body text |
| `--soft` | `#535b75` | Captions on white |

- Remove the Kalam handwriting font completely: import, CSS, `package.json` and `yarn.lock`. Captions and the quote use Anek Latin.
- Headings at weight 650. Maximum sizes: h1 112px, h2 84px, Certified in 56px, contact email 52px.
- No shadow on photos or screenshots. Journey rule 2px, project list rules 1px.
- The lightbox and 404 page use the new colours too, including the maroon-tinted `rgb(43 10 20)` borders and backdrop and `#1a060c`.
- Print stays black on white. Print the roles in a single column so they break cleanly across pages.
- Tab icon (`frontend/public/icon.svg`): white "MA" on an indigo square. Draw the letters as paths, because a favicon cannot load the site's font.
- Share image (`frontend/public/share.jpg`): the same photo and headline on sky with indigo text. 1200x630, progressive JPEG, no metadata.

## Journey

- No graphic and no intro line. Delete `Garland.astro`, `FlowerDefs.astro`, `journey.text` and the `.lead` paragraph.
- In `index.astro`, remove the `<div>` inside `<li class="role">`, so the title, dates, text and photo are direct children of `.role`.
- Above 1100px: five equal columns, `repeat(5, minmax(0, 1fr))`, under the 2px rule, with about 24px of padding below the rule and a 28px column gap. `.role` spans four rows with `grid-template-rows: subgrid` and `row-gap: 0`, so titles, dates, text and photos each start on a shared line.
- The current role's title wraps to three lines or more. Reduce `.role h3` slightly, for example `clamp(21px, 1.8vw, 26px)`, to limit the empty space under the one-line titles.
- At 1100px and below: roles stack with no rule, text above photo. Reset the old `34px minmax(0, 1fr)` columns and the subgrid. Photos keep the 520px maximum width.
- All five photos use `aspect-ratio: 4 / 3` with `height: auto`. Remove the per-photo heights. 4:3 was tested on the real photos: everyone stays in frame, while taller crops cut people off at the edges. Starting `object-position` values: `school-award` 50% 30%, `first-days-canteen` 50% 25%, `devday-team` 50% 62%. The other two are already 4:3.
- In `Photo.astro`, set the role sizes to `(max-width:1100px) min(90vw,520px),min(17vw,265px)`.
- `countMonths` has no other use, so remove it.

## Copy

All in `frontend/content/site.js`, except the date format.

| Where | Text |
| --- | --- |
| `hero.text` | I'm a Forward Deployed Engineer and AI developer at HCLTech in Bengaluru. I spent my first years here packaging software manually. Now I build tools to automate that work. |
| `journey.heading` | From Jharkhand to Karnataka |
| Scholar | Joined HCLTech's training programme a few months after finishing school. Learned networking and Active Directory. |
| Scholar caption | At MK DAV Public School, 2022 |
| Intern | Moved to Bengaluru, Karnataka, and packaged my first applications. |
| Intern caption | My first days on the HCLTech campus |
| AI Engineer | Worked in the Application Packaging Factory, where I built AI tools for the work I used to do manually. |
| Current role title | Forward Deployed Engineer and AI Developer |
| Current role | Joined the AI Adoption Centre of Excellence, where I build AI agents and help teams use them. |
| Open-ended dates | Nov 2026 to present (`formatPeriod` in `frontend/lib/dates.js`) |
| `stage.heading` | Talks and events |
| Aarohan 2026 | Aarohan is an HCLTech event that helps students plan their early careers. I spoke at its AI Masterclass about how AI fits into everyday work, and what I'd tell students who are starting out now. |
| `aarohan-stage` alt | Asif standing behind the Aarohan podium in front of a bright blue screen |
| DFS Black Belt 2.0 | Co-led a session about OpenAI for leaders in Digital Foundation Services (DFS). |
| Self-Evolving Transpiler | Turns old VBScript installers into modern PowerShell. It converts known patterns using fixed rules. When it finds something new, it suggests a rule, and a person approves it before it's used. |
| Serenity | An IT support desk where AI answers first, by voice or text, and hands the request to a person when needed. Every verified fix can become an approved article that helps with the next request. |
| AICP | Short for AI CoPackager. AI helps plan each Windows package, which is then built from fixed templates and tested before release. |
| `diwali-team` caption | Diwali at the office |

Unchanged on purpose: the headline, "Certified in", the "Talks" menu link, the Analyst text and everything not listed. Daltonganj no longer appears on the page. Do not name TechBee.

## Photos

Remove the blur from photos Asif has already posted on LinkedIn. A blur cannot be undone, so each one is made again from its original in `~/Pictures/portfolio-originals/`, outside the repo.

| Photo | What the blur hides | Crop from the original |
| --- | --- | --- |
| `school-award` | The award card Asif is receiving | None, 800x720 |
| `first-days-canteen` | Asif's ID badge | None, 800x1000 |
| `aarohan-group` | A colleague's ID badge | Left 0, top 135, 1230x788 |

Checked on 1 January 2027: no personal detail is readable on any of them at full size. Save as progressive JPEG, quality 84, with no metadata.

Stay blurred:

- `hackathon-desk`: it is on LinkedIn, but the laptop screen shows a client's name and a user ID. Make this blur smoother: start from the current blurred file, never the original, blur the screen area further, and feather the edge so it looks like an out-of-focus screen with no visible blocks or hard edge. The text must stay unrecoverable.
- `blackbelt-group`, `diwali-team` and `christmas-selfie`: not found in Asif's LinkedIn posts, and they show colleagues' badges.

The other photos were never blurred.

## Stashed draft

`stash@{0}`, "Indigo redesign draft", holds an earlier attempt based on `329341b`. Read files from it, do not `git stash pop` it, and do not drop it.

- Reusable: everything in `globals.css` except Journey, the blue values, `theme-color`, the share image (look at it first), and the Kalam removal in `package.json` and `yarn.lock`.
- Out of date: `MonthBlocks.astro`, all Journey rules in `globals.css`, the tab icon, both test files, `GLOSSARY.md` and the old spec edits. In `site.js`: `journey.text`, "FDE and AI Developer", "Certifications", "before it's used again", and the hero, Scholar and Aarohan text. It never touched `dates.js`.
- Copy every string from the table above, not from the stash.

## Related files

- `content.test.js`: remove the two `countMonths` tests, its import and the `role` helper. Expect "Nov 2026 to present".
- `build.test.js`: remove the garland checks, including from the test name, and expect one woff2 file instead of two.
- `.github/workflows/deploy.yml`: remove "current-role garlands" from the schedule comment. Keep the schedule itself.
- `README.md` photo rule: say "no readable ID badges" instead of "have badges blurred".
- `CLAUDE.md`: point to this spec as well, and say Astro instead of Next.js.
- `GLOSSARY.md`: remove Garland.
- `README.md`: remove the flower count and Garland mentions. The scheduled rebuild now only matters for certification expiry.
- `.scratch/portfolio-redesign/spec.md`: add one line at the top pointing here.
