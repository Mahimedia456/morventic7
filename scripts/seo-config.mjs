export function seoConfig(env = {}) {
  const productionHost = env.VERCEL_PROJECT_PRODUCTION_URL;
  const site = (env.SITE_URL || (productionHost ? 'https://' + productionHost : '') || 'https://morventic7.vercel.app').replace(/\/$/, '');
  let parsed;
  try { parsed = new URL(site); } catch { throw new Error('SITE_URL must be an HTTPS origin'); }
  if (parsed.protocol !== 'https:' || parsed.origin !== site || parsed.username || parsed.password)
    throw new Error('SITE_URL must be an HTTPS origin without a path');
  const indexPublic = env.VERCEL_ENV !== 'preview' && env.INDEXING_ENABLED !== 'false';
  const legalReviewed = env.LEGAL_REVIEWED === 'true' && env.BUSINESS_REVIEWED === 'true' &&
    Boolean(env.VITE_OWNER?.trim() && env.VITE_ADDRESS?.trim());
  const isIndexable = path => indexPublic && (!/^\/(de|en|zh)\/(impressum|privacy)(\/|$)/.test(path) || legalReviewed);
  return { site, indexPublic, legalReviewed, isIndexable };
}
