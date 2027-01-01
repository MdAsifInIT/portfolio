import { photos } from '../photos/index.js';

/** A photo from ../photos. Each crop is set in globals.css through `data-photo`. */
export function Photo({ photo, eager = false }) {
  const { src, width, height } = photos[photo.file];
  return (
    <img
      src={src}
      width={width}
      height={height}
      alt={photo.alt}
      data-photo={photo.file}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
    />
  );
}

export function CaptionedPhoto({ photo, className }) {
  return (
    <figure className={className}>
      <Photo photo={photo} />
      {photo.caption && <figcaption className="note">{photo.caption}</figcaption>}
    </figure>
  );
}
