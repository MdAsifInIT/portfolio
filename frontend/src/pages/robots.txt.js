import { basePath } from '../../lib/urls.js';

export function GET() {
  const isAlpha = basePath.endsWith('/alpha');
  const body = isAlpha ? 'User-agent: *\nDisallow: /\n' : 'User-agent: *\nAllow: /\n';
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
