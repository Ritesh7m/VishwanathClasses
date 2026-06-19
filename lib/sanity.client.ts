import { createClient } from 'next-sanity'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production'
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? '2026-06-16'

if (!projectId) {
  throw new Error(
    'Missing NEXT_PUBLIC_SANITY_PROJECT_ID environment variable. ' +
      'Add it to your .env.local file.'
  )
}

export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  // Use `false` on the server so Next.js can cache fetches.
  // The Studio itself uses its own client created in sanity.config.ts.
  useCdn: process.env.NODE_ENV === 'production',
})
