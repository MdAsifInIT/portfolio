import { notFound, site } from '../content/site.js';
import { basePath } from '../lib/urls.js';

export const metadata = { title: `${notFound.title}, ${site.name}` };

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>{notFound.heading}</h1>
      <p>{notFound.text}</p>
      <a className="button" href={`${basePath}/`}>
        {notFound.homeLink}
      </a>
    </main>
  );
}
