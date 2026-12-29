import { createClient, type SanityClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import type { SanityImageAsset } from './types';

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID?.trim() || '';
const dataset = import.meta.env.PUBLIC_SANITY_DATASET?.trim() || 'production';
const apiVersion = import.meta.env.PUBLIC_SANITY_API_VERSION?.trim() || '2026-01-01';

export const isSanityConfigured = Boolean(projectId);

export const sanityClient: SanityClient | null = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
      perspective: 'published',
    })
  : null;

const builder = sanityClient ? createImageUrlBuilder(sanityClient) : null;

/**
 * Resolves a Sanity image asset or falls back to a local static path.
 */
export function resolveImageUrl(
  image: SanityImageAsset | string | undefined,
  options: { width?: number; height?: number; quality?: number; format?: 'jpg' | 'png' | 'webp' } = {},
): string {
  if (!image) return '';
  if (typeof image === 'string') return image;
  if (builder && image.asset) {
    let url = builder.image(image).fit('max').quality(options.quality ?? 82);
    url = options.format ? url.format(options.format) : url.auto('format');
    if (options.width) url = url.width(options.width);
    if (options.height) url = url.height(options.height);
    return url.url();
  }
  return image.asset?.url ?? '';
}
