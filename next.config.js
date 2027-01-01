/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // /contact was replaced by /branches — keep old links and search results working.
      {
        source: "/contact",
        destination: "/branches",
        permanent: true
      },
      // Pages of the old WordPress site that Google still shows. Each goes to its closest new page.
      ...Object.entries({
        "/digital-marketing-educational-institutes-guide": "/services/digital-marketing-for-educational-institutes",
        "/blogs": "/knowledge-hub",
        "/blog": "/knowledge-hub",
        "/projects": "/#work",
        "/about": "/",
        "/home": "/",
        "/Home": "/",
        "/digitalhub360": "/",
        "/elementor-689": "/",
        "/landing-page": "/",
        "/sitemap_index.xml": "/sitemap.xml",
        "/sitemaps.xml": "/sitemap.xml"
      }).map(([source, destination]) => ({ source, destination, permanent: true }))
    ];
  }
};

module.exports = nextConfig;
