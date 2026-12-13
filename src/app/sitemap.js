import { getAllPosts, getAllCategories } from '@/lib/mdx';

export default async function sitemap() {
  const baseUrl = 'https://www.catallergyguide.com';

  // Base routes
  const staticRoutes = [
    '',
    '/tools',
    '/tools/allergy-quiz',
    '/tools/breed-matcher',
    '/privacy-policy',
    '/disclaimer',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1.0 : 0.7,
  }));

  // Category routes
  const categories = getAllCategories();
  const categoryRoutes = categories.map((categorySlug) => ({
    url: `${baseUrl}/${categorySlug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  // Blog post routes
  const posts = getAllPosts();
  const postRoutes = posts.map((post) => ({
    url: `${baseUrl}/${post.category}/${post.slug}`,
    lastModified: new Date(post.date || Date.now()),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...categoryRoutes, ...postRoutes];
}

