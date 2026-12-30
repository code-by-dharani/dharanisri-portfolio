/**
 * Resolves a static asset path located in `public/` so it works reliably both
 * in local development (`base: '/'`) and on GitHub Pages (`base: '/dharanisri-portfolio/'`).
 */
export function resolveAsset(path: string): string {
  const clean = path.replace(/^\/+/, '');
  const base = import.meta.env.BASE_URL || '/';
  return base.endsWith('/') ? `${base}${clean}` : `${base}/${clean}`;
}
