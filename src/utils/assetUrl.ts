/**
 * Resolves a local asset path against Vite's configured `BASE_URL` so the app
 * works identically on root domains (Vercel, Cloudflare, Netlify) and subpath
 * hosts (e.g. GitHub Pages `/repo-name/`).
 */
export function resolveAssetUrl(input: string): string {
  if (!input) return input;
  if (
    input.startsWith('data:') ||
    input.startsWith('blob:') ||
    input.startsWith('http://') ||
    input.startsWith('https://')
  ) {
    return input;
  }

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = input.startsWith('/') ? input.slice(1) : input;
  return `${normalizedBase}${cleanPath}`;
}
