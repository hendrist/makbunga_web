import { createReader } from '@keystatic/core/reader';
import { marked } from 'marked';
import keystaticConfig from '../../keystatic.config';

export const reader = createReader(process.cwd(), keystaticConfig);

export function renderMarkdown(content: string | null | undefined): string {
  if (!content) return '';
  return marked.parse(content, { async: false }) as string;
}

export async function getSiteSettings() {
  const data = await reader.singletons.siteSettings.read();
  if (!data) {
    throw new Error('Site settings content is missing at src/content/settings/site.json');
  }
  return data;
}

export async function getHomePage() {
  const data = await reader.singletons.homePage.read();
  if (!data) {
    throw new Error('Home page content is missing at src/content/pages/home.json');
  }
  return data;
}

export async function getAboutPage() {
  const data = await reader.singletons.aboutPage.read();
  if (!data) {
    throw new Error('About page content is missing at src/content/pages/about.json');
  }
  return data;
}

export async function getLinkPage() {
  const data = await reader.singletons.linkPage.read();
  if (!data) {
    throw new Error('Link page content is missing at src/content/pages/link.json');
  }
  return data;
}

export async function getAllProducts() {
  const entries = await reader.collections.products.all();
  return entries.map((item) => ({
    slug: item.slug,
    ...item.entry,
  }));
}

export async function getProductBySlug(slug: string) {
  const entry = await reader.collections.products.read(slug);
  if (!entry) return null;
  return { slug, ...entry };
}

export async function getAllJournalPosts() {
  const entries = await reader.collections.journal.all();
  return entries
    .map((item) => ({
      slug: item.slug,
      ...item.entry,
    }))
    .sort((a, b) => (b.publishedDate || '').localeCompare(a.publishedDate || ''));
}

export async function getJournalPostBySlug(slug: string) {
  const entry = await reader.collections.journal.read(slug);
  if (!entry) return null;
  return { slug, ...entry };
}

export async function getAllGalleryItems() {
  const entries = await reader.collections.gallery.all();
  return entries
    .map((item) => ({
      slug: item.slug,
      ...item.entry,
    }))
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}
