import { FlowerDefs, Garland } from '../components/Garland.js';
import { CaptionedPhoto, Photo } from '../components/Photo.js';
import {
  certifications,
  certified,
  contact,
  events,
  hero,
  journey,
  projects,
  roles,
  site,
  stage,
  talks,
  team,
  teamPhotos,
  work,
} from '../content/site.js';
import { countMonths, formatMonth, formatPeriod, isValidOn, todayInIndia } from '../lib/dates.js';
import { absoluteUrl } from '../lib/urls.js';

// Set here and not in the layout, so the 404 page doesn't claim to be the home page.
export const metadata = {
  alternates: { canonical: absoluteUrl('/') },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: site.name,
    url: absoluteUrl('/'),
    title: site.title,
    description: site.description,
    images: [{ url: absoluteUrl('/share.jpg'), width: 1200, height: 630, alt: site.shareImageAlt }],
  },
  twitter: { card: 'summary_large_image' },
};

const mailto = `mailto:${contact.email}`;

function Header() {
  return (
    <header className="site-header">
      <a href="#top">{site.name}</a>
      <nav aria-label="Sections">
        {site.nav.map(({ label, href }) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>{hero.heading}</h1>
        <p>{hero.text}</p>
        <div className="hero-links">
          <a className="button" href="#work">
            {hero.workLink}
          </a>
          <a href={mailto}>{hero.emailLink}</a>
        </div>
      </div>
      <div className="hero-photo">
        <Photo photo={hero.photo} eager />
      </div>
    </section>
  );
}

function Journey({ today }) {
  return (
    <section className="journey" id="journey">
      <h2>{journey.heading}</h2>
      <p className="lead">{journey.text}</p>
      <ol className="roles">
        {roles.map((role, index) => (
          <li className="role" key={role.title}>
            <Garland months={countMonths(role, today)} index={index} />
            <div>
              <h3>{role.title}</h3>
              <p className="when">{formatPeriod(role)}</p>
              <p>{role.text}</p>
              <CaptionedPhoto photo={role.photo} />
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Occasion({ name, text, when }) {
  return (
    <>
      <h3>{name}</h3>
      <p>{text}</p>
      <p className="note">{when}</p>
    </>
  );
}

function Stage() {
  const [mainTalk, ...otherTalks] = talks;
  return (
    <section className="stage" id="talks">
      <h2>{stage.heading}</h2>
      <article className="main-talk">
        <Photo photo={mainTalk.photo} />
        <div>
          <blockquote>“{stage.quote}”</blockquote>
          <Occasion {...mainTalk} />
        </div>
      </article>
      <div className="occasions">
        {otherTalks.map((talk) => (
          <article key={talk.name}>
            <Photo photo={talk.photo} />
            <Occasion {...talk} />
          </article>
        ))}
        {events.flatMap((event) => {
          const [mainPhoto, ...otherPhotos] = event.photos;
          return [
            <article key={event.name}>
              <Photo photo={mainPhoto} />
              <Occasion {...event} />
            </article>,
            ...otherPhotos.map((photo) => <CaptionedPhoto key={photo.file} photo={photo} />),
          ];
        })}
      </div>
    </section>
  );
}

function ProjectText({ project }) {
  return (
    <div>
      <h3>{project.name}</h3>
      <p>{project.text}</p>
      <p className="code">
        {project.url ? (
          <a href={project.url} aria-label={`${work.codeLink} for ${project.name}`}>
            {work.codeLink}
          </a>
        ) : (
          (project.status ?? work.privateCode)
        )}
      </p>
    </div>
  );
}

function Work() {
  return (
    <section className="work" id="work">
      <h2>{work.heading}</h2>
      {projects
        .filter((project) => project.photo)
        .map((project) => (
          <article className="project" key={project.name}>
            <div className="screenshot">
              <Photo photo={project.photo} />
            </div>
            <ProjectText project={project} />
          </article>
        ))}
      <ul className="project-list">
        {projects
          .filter((project) => !project.photo)
          .map((project) => (
            <li key={project.name}>
              <ProjectText project={project} />
            </li>
          ))}
      </ul>
    </section>
  );
}

function Team() {
  return (
    <section className="team">
      <h2>{team.heading}</h2>
      <div className="team-photos">
        {teamPhotos.map(({ photo }) => (
          <CaptionedPhoto key={photo.file} photo={photo} />
        ))}
      </div>
    </section>
  );
}

function Certifications({ today }) {
  return (
    <section className="certifications">
      <h2>{certified.heading}</h2>
      <ul>
        {certifications
          .filter((certification) => isValidOn(certification, today))
          .map(({ name, issued, expires, url }) => (
            <li key={name}>
              {url ? <a href={url}>{name}</a> : <span>{name}</span>}
              <span className="when">
                {formatMonth(issued)}
                {expires && `, valid to ${formatMonth(expires)}`}
              </span>
            </li>
          ))}
      </ul>
    </section>
  );
}

function Contact() {
  return (
    <footer className="contact" id="contact">
      <h2>{contact.heading}</h2>
      <a className="email" href={mailto}>
        {contact.email}
      </a>
      <ul>
        {contact.links.map(({ label, url }) => (
          <li key={label}>
            <a href={url}>{label}</a>
          </li>
        ))}
      </ul>
    </footer>
  );
}

export default function Home() {
  const today = todayInIndia();
  return (
    <div id="top">
      <a className="skip-link" href="#main">
        {site.skipLink}
      </a>
      <FlowerDefs />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Journey today={today} />
        <Stage />
        <Work />
        <Team />
        <Certifications today={today} />
      </main>
      <Contact />
    </div>
  );
}
