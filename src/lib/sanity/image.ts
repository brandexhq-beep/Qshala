import { createImageUrlBuilder } from '@sanity/image-url';
import { sanityClient, isSanityConfigured } from './client';

const builder = isSanityConfigured() ? createImageUrlBuilder(sanityClient) : null;

function optimizeSanityCdnUrl(
  url: string,
  width?: number,
  height?: number,
  fit: 'crop' | 'max' | 'fill' | 'clip' = 'crop'
): string {
  if (!url || !url.includes('cdn.sanity.io/images/')) return url;
  const baseUrl = url.split('?')[0];
  const params = new URLSearchParams();
  if (typeof width === 'number') params.set('w', String(width));
  if (typeof height === 'number') params.set('h', String(height));
  if (typeof width === 'number' && typeof height === 'number') {
    params.set('fit', fit);
  } else if (typeof width === 'number') {
    params.set('fit', 'max');
  }
  params.set('auto', 'format');
  params.set('q', '82');
  return `${baseUrl}?${params.toString()}`;
}

export function getImageUrl(
  source: any,
  widthOrFallback?: number | string,
  height?: number,
  fit: 'crop' | 'max' | 'fill' | 'clip' = 'crop'
): string {
  const fallback = typeof widthOrFallback === 'string' ? widthOrFallback : '';
  const width = typeof widthOrFallback === 'number' ? widthOrFallback : undefined;
  if (!source) return fallback;
  if (typeof source === 'string') {
    return optimizeSanityCdnUrl(source, width, height, fit);
  }

  // Handle nested gallery image wrapper { image: { asset: ... } }
  const target = source.image ? source.image : source;

  // Prefer Sanity image builder when asset ref/id exists (respects hotspot & crop + serves WebP)
  const hasAsset = Boolean(target?.asset?._ref || target?.asset?._id || target?._ref);
  if (builder && hasAsset) {
    try {
      let img = builder.image(target).auto('format').quality(82);
      if (typeof width === 'number') img = img.width(width);
      if (typeof height === 'number') img = img.height(height);
      const activeFit = (typeof width === 'number' && typeof height === 'number') ? fit : 'max';
      return img.fit(activeFit).url();
    } catch {
      // Fall through to URL optimization below
    }
  }

  // Direct string URL on object or dereferenced asset url (optimize if Sanity CDN)
  const directUrl =
    (typeof source.url === 'string' && source.url) ||
    (typeof source.asset?.url === 'string' && source.asset.url) ||
    (typeof target?.url === 'string' && target.url) ||
    (typeof target?.asset?.url === 'string' && target.asset.url) ||
    '';

  if (directUrl && (directUrl.startsWith('http') || directUrl.startsWith('/'))) {
    return optimizeSanityCdnUrl(directUrl, width, height, fit);
  }

  return fallback;
}
