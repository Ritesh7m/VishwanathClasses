import { createImageUrlBuilder } from '@sanity/image-url'
import type { SanityImageSource } from '@sanity/image-url/lib/types/types'
import { sanityClient } from './sanity.client'

const builder = createImageUrlBuilder(sanityClient)

/**
 * Returns an image URL builder instance for the given Sanity image source.
 *
 * Usage:
 *   urlFor(image).width(400).height(400).fit('crop').url()
 */
export function urlFor(source: SanityImageSource) {
  return builder.image(source)
}
