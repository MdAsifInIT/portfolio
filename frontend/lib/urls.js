const origin = 'https://mdasifinit.github.io';

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** An absolute URL for canonical and share tags, such as '/share.jpg'. */
export const absoluteUrl = (path) => `${origin}${basePath}${path}`;
