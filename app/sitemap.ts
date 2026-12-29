import type { MetadataRoute } from "next";
import { branchPages } from "@/content/branch-pages";
import { products } from "@/content/products";
import { ownPages } from "@/content/services";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "",
    "/services",
    "/products",
    "/knowledge-hub",
    "/roi-lab",
    "/branches",
    "/privacy-policy",
    "/terms-and-conditions",
    "/data-deletion"
  ].map((route) => ({
    url: `${SITE_URL}${route}`
  }));

  const serviceRoutes = ownPages.map((service) => ({ url: `${SITE_URL}/services/${service.slug}` }));

  const branchRoutes = branchPages.map((page) => ({ url: `${SITE_URL}/branches/${page.slug}` }));

  const productRoutes = products
    // Same rule as the "Learn more" link: a product with no features listed has no page of its own.
    .filter((product) => product.status === "live" && product.features.length > 0)
    .map((product) => ({
      url: `${SITE_URL}/products/${product.slug}`
    }));

  let postRoutes: MetadataRoute.Sitemap = [];
  try {
    const res = await fetch(
      "https://cms.serves.in/api/v1/posts?site=pub_0b118e097c041c2fdd4679688170dbb8&type=blog",
      {
        next: { revalidate: 3600 }
      }
    );
    if (res.ok) {
      const data = await res.json();
      const posts = data.posts || [];
      postRoutes = posts.map((post: any) => {
        const rawDate = post.date || post.publishedAt || post.createdAt || new Date().toISOString();
        return {
          url: `${SITE_URL}/knowledge-hub/${post.slug}`,
          lastModified: new Date(rawDate)
        };
      });
    }
  } catch (e) {
    console.error("Failed to fetch posts for sitemap", e);
  }

  return [...staticRoutes, ...serviceRoutes, ...branchRoutes, ...productRoutes, ...postRoutes];
}
