import { createClient } from 'next-sanity';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim();
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2025-01-01';

/** Placeholder ID satisfies next-sanity at module load when env is absent (e.g. CI/build without `.env`). */
const resolvedProjectId = projectId || 'local-build-placeholder';

export const sanityClient = createClient({
  projectId: resolvedProjectId,
  dataset,
  apiVersion,
  useCdn: true,
});

export function isSanityConfigured() {
  return Boolean(projectId && dataset);
}
