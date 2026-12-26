import type { CSSProperties } from 'react';
import { basePath } from './base';
import { photos, type PhotoKey } from '../photos';

export type PhotoSrc = { src: string; width: number; height: number };

export function photoSrc(key: PhotoKey): PhotoSrc {
  const meta = photos[key];
  return {
    src: `${basePath()}${meta.file}`,
    width: meta.width,
    height: meta.height
  };
}

type PhotoBaseProps = {
  id: PhotoKey;
  className?: string;
  style?: CSSProperties;
  sizes?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
};

type PhotoWithAlt = PhotoBaseProps & {
  alt: string;
  decorative?: false;
};

type PhotoDecorative = PhotoBaseProps & {
  alt?: never;
  decorative: true;
};

export type PhotoProps = PhotoWithAlt | PhotoDecorative;

export function Photo({
  id,
  alt,
  decorative,
  className,
  style,
  sizes,
  loading = 'lazy',
  fetchPriority
}: PhotoProps) {
  const { src, width, height } = photoSrc(id);
  const isDecorative = decorative === true;
  return (
    <img
      src={src}
      width={width}
      height={height}
      alt={isDecorative ? '' : alt}
      aria-hidden={isDecorative ? 'true' : undefined}
      className={className}
      style={style}
      sizes={sizes}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      draggable={false}
    />
  );
}

export default Photo;
