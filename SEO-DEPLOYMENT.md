# SEO deployment

Public pages are indexable in production by default. Vercel preview builds and builds with INDEXING_ENABLED=false receive noindex,follow. Legal notice and privacy pages remain noindex until verified owner/address and BUSINESS_REVIEWED=true and LEGAL_REVIEWED=true are supplied. Certificate and SMTP settings do not block indexing of public pages.

Set SITE_URL to the HTTPS origin of the actual canonical production domain, with no path. If unset, the build uses VERCEL_PROJECT_PRODUCTION_URL when available, otherwise https://morventic7.vercel.app. Rebuild after changing environment variables. Keep the same canonical origin across deployments.

The build creates canonical and hreflang links, Open Graph metadata, robots.txt and sitemap.xml. Only indexable routes appear in the sitemap. Preview builds are excluded from indexing. Verify the production HTML and HTTP headers after deployment, including any hosting-level X-Robots-Tag.

Vercel build command is npm run build, output dist. The inquiry API requires a serverless Node runtime and SMTP environment variables. Static-only hosting cannot run the API. Use npm run mail:verify separately to check SMTP login and verify a real enquiry separately. Do not set review flags until the business and legal content have been verified.

Run npm run check and npm run build locally. Review the deployed page in PageSpeed Insights after the production deployment completes. A specific Lighthouse score is not guaranteed.
