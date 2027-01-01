// Every fact and line of copy on the site. Photo files live in ../photos.
// Words with a fixed meaning here, such as Role and Talk, are in /GLOSSARY.md.

export const site = {
  name: 'Md Asif',
  title: 'Md Asif, AI developer and speaker in Bengaluru',
  description:
    "I'm a Forward Deployed Engineer and AI developer at HCLTech in Bengaluru. I build AI tools, then help people actually use them.",
  shareImageAlt: 'Md Asif speaking at a podium, beside the words “I build AI tools, then help people actually use them.”',
  skipLink: 'Skip to content',
  nav: [
    { label: 'Journey', href: '#journey' },
    { label: 'Talks', href: '#talks' },
    { label: 'Work', href: '#work' },
    { label: 'Contact', href: '#contact' },
  ],
};

export const hero = {
  heading: 'I build AI tools, then help people actually use them.',
  text: "I'm a Forward Deployed Engineer and AI developer at HCLTech in Bengaluru. I started in Daltonganj, Jharkhand, and spent my first years packaging software by hand. Now I build the tools that take on that work.",
  workLink: 'See my work',
  emailLink: 'Email me',
  photo: { file: 'aarohan-podium', alt: 'Asif speaking into two microphones at a podium, one hand raised to make a point' },
};

export const journey = {
  heading: 'Daltonganj to Bengaluru',
  text: 'Each garland is one role at HCLTech. Each flower is a month I spent in it.',
};

// Leave out `end` for the current role.
export const roles = [
  {
    title: 'Scholar',
    start: '2022-11',
    end: '2023-04',
    text: 'Learned networking and Active Directory in Daltonganj, a few months after finishing school.',
    photo: {
      file: 'school-award',
      alt: 'Asif accepting an award from a teacher in front of a school banner, with another teacher beside them',
      caption: '2022, MK DAV Public School',
    },
  },
  {
    title: 'Intern',
    start: '2023-07',
    end: '2023-11',
    text: 'Moved to Bengaluru and packaged my first applications.',
    photo: {
      file: 'first-days-canteen',
      alt: 'Asif in a blue shirt and lanyard, standing among orange chairs in an empty office canteen',
      caption: 'First days on campus',
    },
  },
  {
    title: 'Analyst',
    start: '2023-11',
    end: '2025-03',
    text: 'Packaged and tested 130+ enterprise applications. Started my BSc in Design and Computing (2024 to 2028) at BITS Pilani alongside the job.',
    photo: {
      file: 'volunteering',
      alt: 'A group of adult volunteers outdoors, holding up orange, yellow and grey animal masks',
      caption: 'Making animal masks for school children with HCL Foundation, 2024',
    },
  },
  {
    title: 'AI Engineer',
    start: '2025-03',
    end: '2026-10',
    text: 'Worked in the Application Packaging Factory (APF), where I built AI tools for the work I used to do by hand.',
    photo: {
      file: 'hackathon-desk',
      alt: 'Two laptops and a black HCLTech bottle on a desk mat printed with a world map',
      caption: 'My desk during the 2025 automation hackathon',
    },
  },
  {
    title: 'FDE and AI Developer',
    start: '2026-11',
    text: 'Joined the AI Adoption CoE, where I build AI agents and help teams put them to use.',
    photo: {
      file: 'devday-team',
      alt: 'Asif and four colleagues giving a thumbs up in front of an OpenAI DevDay Exchange wall',
      caption: 'With the team at DevDay',
    },
  },
];

export const stage = {
  heading: 'On stage and in the room',
  quote: 'No matter how smart AI gets, human judgment will always be needed.',
};

export const talks = [
  {
    name: 'Aarohan 2026',
    text: "I spoke at the AI Masterclass about how AI fits into everyday work, and what I'd tell students who are starting out now.",
    when: 'Bengaluru, 3 November 2026',
    photo: { file: 'aarohan-stage', alt: 'Asif standing behind the Aarohan podium with a bright blue screen behind' },
  },
  {
    name: 'DFS Black Belt 2.0',
    text: 'Co-led a session on OpenAI for Digital Foundation Services (DFS) leaders.',
    when: 'December 2026',
    photo: { file: 'blackbelt-group', alt: 'Asif and four colleagues standing in front of a projector screen after the session' },
  },
];

export const events = [
  {
    name: 'OpenAI DevDay Exchange',
    text: 'A day of talks and conversations with the OpenAI team and other developers.',
    when: 'Bengaluru, 16 October 2026',
    photos: [
      { file: 'devday-portrait', alt: 'Asif smiling beside a screen that reads OpenAI DevDay Exchange Bengaluru' },
      {
        file: 'devday-nishant',
        alt: 'A selfie of Nishant Chahar and Asif, both smiling',
        caption: 'With Nishant Chahar at DevDay',
      },
    ],
  },
];

export const work = { heading: "Things I've built", codeLink: 'View code', privateCode: 'Private code' };

// A private project never gets a `url`. One with a photo is shown large.
export const projects = [
  {
    name: 'Self-Evolving Transpiler',
    text: "Turns old VBScript installers into modern PowerShell. Known patterns follow fixed rules. When it meets something new, it suggests a rule, and a person approves it before it's used again.",
    private: true,
    photo: {
      file: 'project-transpiler',
      alt: 'The transpiler upload page, with three VBScript files added and a button to start the conversion',
    },
  },
  {
    name: 'Serenity',
    text: 'An IT support desk where AI takes the first call by voice or text and hands over when a request needs a person. Every verified fix can become an approved article that helps with the next request.',
    private: true,
    status: 'Working proof of concept, private code',
    photo: {
      file: 'project-serenity',
      alt: 'The Serenity support page: a chat about a faulty label printer, next to a form with the request details',
    },
  },
  {
    name: 'Open Project Manager',
    text: 'A plugin that gives AI coding assistants a plan to follow, kept in plain markdown.',
    url: 'https://github.com/MdAsifInIT/open-project-manager',
  },
  {
    name: 'OmniBranch',
    text: 'Runs several AI coding tasks side by side, each on its own Git branch.',
    url: 'https://github.com/MdAsifInIT/OmniBranch',
  },
  {
    name: 'Samruna',
    text: 'Spots repeated work in messy logs and proposes automations for a person to approve.',
    url: 'https://github.com/MdAsifInIT/Samruna',
  },
  {
    name: 'PokeSwitch',
    text: "Shuts down Docker, WSL2 and the GPU when you need your laptop's memory and battery back.",
    url: 'https://github.com/MdAsifInIT/pokeswitch',
  },
  {
    name: 'NotionLM',
    text: 'Keeps one Google Doc up to date with your latest Notion edits.',
    url: 'https://github.com/MdAsifInIT/NotionLM',
  },
  {
    name: 'AICP',
    text: 'Short for AI CoPackager. AI helps plan each Windows package, fixed templates build it, and it gets tested before release.',
    private: true,
  },
  {
    name: 'Inventory Solutions',
    text: 'A web app and a mobile app for tracking products, customers and orders.',
    private: true,
  },
];

export const team = { heading: 'With the team' };

export const teamPhotos = [
  {
    photo: {
      file: 'christmas-selfie',
      alt: 'Asif taking a selfie with about 30 colleagues, a Christmas tree and decorations in the office',
      caption: 'Christmas on our floor. I had the longest arm.',
    },
  },
  {
    photo: {
      file: 'diwali-team',
      alt: 'Asif and five colleagues holding red gift boxes under strings of marigolds and a Happy Diwali banner',
      caption: "Diwali, and the garlands you've been scrolling past",
    },
  },
  {
    photo: {
      file: 'aarohan-group',
      alt: 'Asif and four others on the Aarohan stage, three of them holding cloth gift bags',
      caption: 'After the Aarohan masterclass',
    },
  },
];

export const certified = { heading: 'Certified in' };

// A certification is left out of any build made after its `expires` date.
const learn = 'https://learn.microsoft.com/api/credentials/share/en-us/MdAsif-1297';
const credly = 'https://www.credly.com/badges';

export const certifications = [
  {
    name: 'Azure AI Apps and Agents Developer (AI-103)',
    issued: '2026-07',
    expires: '2027-07-11',
    url: `${learn}/8A679DAEB06D9DB4`,
  },
  {
    name: 'Azure AI Engineer (AI-102)',
    issued: '2026-03',
    expires: '2027-03-24',
    url: `${learn}/D7B75879B909D49E`,
  },
  {
    name: 'Azure Security Engineer (AZ-500)',
    issued: '2025-03',
    expires: '2027-03-18',
    url: `${learn}/9E2C876361FA9307`,
  },
  {
    name: 'GitHub Copilot (GH-300)',
    issued: '2026-07',
    expires: '2028-07-12',
    url: `${learn}/27053EC8CBC55B42`,
  },
  { name: 'Azure Fundamentals (AZ-900)', issued: '2024-10', url: `${learn}/A7B8D707CC57FDFF` },
  { name: 'Azure AI Fundamentals (AI-900)', issued: '2024-05', url: `${learn}/D973C1829FF43E0C` },
  {
    name: 'Google Cloud: Add Agents to Gemini',
    issued: '2026-07',
    url: `${credly}/b80ac416-aa16-4eb5-96aa-900b4333a693`,
  },
  {
    name: 'Google Cloud: Govern Agent Access with Gemini platform',
    issued: '2026-07',
    url: `${credly}/df1ff3c0-a332-4791-af24-5c9e90c0cb18`,
  },
  {
    name: 'Google Cloud: Deploy Gemini with Workspace Data Sources and Model Armor',
    issued: '2026-07',
    url: `${credly}/eb7409ef-0790-4517-a6a1-9a5e5b051f5f`,
  },
];

export const contact = {
  heading: 'Want to build something, or need a speaker?',
  email: 'mdasifinit@gmail.com',
  links: [
    { label: 'LinkedIn', url: 'https://linkedin.com/in/mdasifinit' },
    { label: 'GitHub', url: 'https://github.com/MdAsifInIT' },
    { label: 'YouTube', url: 'https://youtube.com/@mdasifinit' },
    { label: 'Instagram', url: 'https://instagram.com/mdasifinit' },
  ],
};

export const notFound = {
  title: 'Page not found',
  heading: "This page doesn't exist.",
  text: 'The address may be wrong, or the page was on the old site.',
  homeLink: 'Go to the home page',
};
