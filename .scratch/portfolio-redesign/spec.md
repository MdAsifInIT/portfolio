# Portfolio redesign

The colours, Journey layout and some copy are replaced by `.scratch/indigo-redesign/spec.md`.

Status: ready-for-agent

Chosen design: `photo-journal`, picked by Asif on 1 January 2027.

## Goal

Replace the whole site with one page that shows Asif as a person: where he started, what he builds, and where he speaks. It is for people who might hire him or invite him to speak. It should be obvious within one screen who he is, and easy to email him.

## Sources

- Mockups: `docs/redesign/mockups/photo-journal.html`, with desktop and mobile JPGs beside it. The mockup is the reference for layout, type, colour and copy.
- Photos: `docs/redesign/photos/`. Already cropped, badges blurred, metadata removed. Use only these files.
- Mockup HTML is a sketch. Port its look, not its code: links are placeholders and content is built with `innerHTML`.

## Decisions

| Topic | Decision |
| --- | --- |
| Headline | "I build AI tools, then help people actually use them." Approved by Asif. Do not reword. |
| Journey | Daltonganj to Bengaluru. Do not mention TechBee in journey text. It may be visible in Aarohan photos. |
| Talks | Aarohan 2026 and DFS Black Belt 2.0. |
| Events | OpenAI DevDay Exchange. Asif attended and did not speak. |
| People | Name only Nishant Chahar. Nobody else in captions or alt text. |
| Students | No photos of school students. Asif confirmed everyone in `volunteering.jpg` and `aarohan-group.jpg` is 18 or over. One line of text about the December 2026 campus visit is allowed. |
| Left out | The DFS hackathon result, the AI-generated Christmas picture, the office video, testimonials, stock photos. |
| Private projects | Say "Private code". No link, no repository name in the page source. |
| Publishing | Commit to `alpha` and push once every check in ticket 05 passes. Do not touch `main`. |

## Facts

Use these exactly. Do not add numbers, results or client names.

**Roles at HCLTech**

| Role | Dates | Flowers | Text |
| --- | --- | --- | --- |
| Scholar | Nov 2022 to Apr 2023 | 6 | Networking and Active Directory, Daltonganj, Jharkhand |
| Intern | Jul to Nov 2023 | 5 | Moved to the Bengaluru campus, application packaging |
| Analyst | Nov 2023 to Mar 2025 | 17 | Packaged and tested 130+ enterprise applications |
| AI Engineer | Mar 2025 to Oct 2026 | 20 | Built AI tools in the Application Packaging Factory (APF) |
| FDE and AI Developer | Nov 2026 to now | counted at build time | AI Adoption CoE. Spell out Forward Deployed Engineer once. |

November 2023 and March 2025 each belong to two roles, so both garlands count them.

**Education:** BSc Design and Computing, BITS Pilani, 2024 to 2028. MK DAV Public School, finished 2022.

**Talks and events**

- Aarohan 2026, Bengaluru, 3 November 2026. Spoke at the AI Masterclass.
- DFS Black Belt 2.0, December 2026. Co-led a session on OpenAI for Digital Foundation Services (DFS) leaders.
- OpenAI DevDay Exchange, Bengaluru, 16 October 2026.

Quote, from Asif's own LinkedIn post: "No matter how smart AI gets, human judgment will always be needed."

**Projects**, in order. Copy is in the mockup.

| Project | Code |
| --- | --- |
| Self-Evolving Transpiler (screenshot) | Private |
| Serenity (screenshot, "working proof of concept") | Private |
| Open Project Manager | https://github.com/MdAsifInIT/open-project-manager |
| OmniBranch | https://github.com/MdAsifInIT/OmniBranch |
| Samruna | https://github.com/MdAsifInIT/Samruna |
| PokeSwitch | https://github.com/MdAsifInIT/pokeswitch |
| NotionLM | https://github.com/MdAsifInIT/NotionLM |
| AICP | Private |
| Inventory Solutions | Private |

**Certifications**

Checked in Asif's Microsoft Learn profile on 1 January 2027. His LinkedIn has older dates for AI-102 and AZ-500; use these. Expired ones (AZ-104, Azure Data Engineer, Cybersecurity Architect) stay off the page.

| Name | Issued | Expires | Proof |
| --- | --- | --- | --- |
| Azure AI Apps and Agents Developer (AI-103) | Jul 2026 | 11 Jul 2027 | https://learn.microsoft.com/api/credentials/share/en-us/MdAsif-1297/8A679DAEB06D9DB4 |
| Azure AI Engineer (AI-102) | Mar 2026 | 24 Mar 2027 | https://learn.microsoft.com/api/credentials/share/en-us/MdAsif-1297/D7B75879B909D49E |
| Azure Security Engineer (AZ-500) | Mar 2025 | 18 Mar 2027 | https://learn.microsoft.com/api/credentials/share/en-us/MdAsif-1297/9E2C876361FA9307 |
| GitHub Copilot (GH-300) | Jul 2026 | 12 Jul 2028 | https://learn.microsoft.com/api/credentials/share/en-us/MdAsif-1297/27053EC8CBC55B42 |
| Azure Fundamentals (AZ-900) | Oct 2024 | never | https://learn.microsoft.com/api/credentials/share/en-us/MdAsif-1297/A7B8D707CC57FDFF |
| Azure AI Fundamentals (AI-900) | May 2024 | never | https://learn.microsoft.com/api/credentials/share/en-us/MdAsif-1297/D973C1829FF43E0C |
| Google Cloud: Add Agents to Gemini | Jul 2026 | not checked | https://www.credly.com/badges/b80ac416-aa16-4eb5-96aa-900b4333a693 |
| Google Cloud: Govern Agent Access with Gemini platform | Jul 2026 | not checked | https://www.credly.com/badges/df1ff3c0-a332-4791-af24-5c9e90c0cb18 |
| Google Cloud: Deploy Gemini with Workspace Data Sources and Model Armor | Jul 2026 | not checked | https://www.credly.com/badges/eb7409ef-0790-4517-a6a1-9a5e5b051f5f |

One row each. The name is the link when there is proof.

Show the issue month, and "valid to" for anything that expires. A build leaves out expired certifications, but the live page only changes when it is rebuilt, so rebuild after each expiry. The first two are 18 and 24 March 2027.

**Contact:** mdasifinit@gmail.com, https://linkedin.com/in/mdasifinit, https://github.com/MdAsifInIT, https://youtube.com/@mdasifinit, https://instagram.com/mdasifinit

## Technical shape

- Keep `frontend/` as the app folder so the deploy workflow keeps working. Delete everything else in it, and delete `backend/`.
- Next.js App Router with `output: 'export'`, `trailingSlash`, unoptimized images and `NEXT_PUBLIC_BASE_PATH`. Pin exact versions. Use `next` 16.2.12 with matching `react` and `react-dom` 19.x. Next 16 needs Node 20.9 or later.
- Plain CSS. No Tailwind, UI kit, animation library or icon pack. Ship no client JavaScript of our own: the whole page is server rendered.
- All facts live in one file, `frontend/content/site.js`. Components hold no copy about roles, talks or projects.
- Import photos from `frontend/photos/` as modules, so the base path, width and height are handled. A plain string path breaks under `/portfolio/alpha`.
- Load fonts with `next/font/google`. `Anek_Latin` needs `axes: ['wdth']` and no `weight` list, because extra axes only work with the variable font. `Kalam` is not variable, so give it `weight: ['400', '700']`.
- The site origin is `https://mdasifinit.github.io`. Build canonical and share image URLs as origin + `NEXT_PUBLIC_BASE_PATH` + path.
- GitHub Pages only serves the 404 page at the root of the site, so the custom one appears after a `main` deploy, not under `/alpha/`.

## Quality bar

- Works from 320px to 1920px with no sideways page scroll.
- Only the first photo loads eagerly. First load under 1.5 MB, longest side of any photo 1600px.
- Real headings in order, a skip link, a `<main>`, visible focus, useful alt text on every photo (the mockup leaves some empty), and WCAG AA contrast. Pink text is `#B82268`; the brighter pinks are for flowers only. Garlands are hidden from screen readers because the dates already say it.
- If anything moves, it stops under `prefers-reduced-motion`. The page is complete without motion.
- Title, description, canonical URL, favicon, and a 1200x630 share image made from the podium photo with an absolute URL.
