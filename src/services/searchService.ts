/**
 * Global Search Service — registry-based pattern.
 * New modules register their searchable data via registerProvider.
 * Future: replace with GET /api/admin/search?q=term
 */

export interface SearchResult {
  id: string;
  title: string;
  subtitle?: string;
  category: string; // grouping label
  path: string; // navigation target
  icon?: string;
}

type SearchProvider = (query: string) => SearchResult[] | Promise<SearchResult[]>;

const providers: Map<string, SearchProvider> = new Map();

export function registerSearchProvider(name: string, provider: SearchProvider) {
  providers.set(name, provider);
}

export function unregisterSearchProvider(name: string) {
  providers.delete(name);
}

export async function globalSearch(query: string): Promise<SearchResult[]> {
  if (!query.trim()) return [];
  const q = query.toLowerCase().trim();
  const results: SearchResult[] = [];
  for (const [, provider] of providers) {
    const items = await provider(q);
    results.push(...items);
  }
  return results;
}

// ---- Built-in providers ----

// Navigation modules provider
const NAV_ITEMS: SearchResult[] = [
  { id: 'nav-dash', title: 'Dashboard', category: 'Modules', path: '/dashboard' },
  { id: 'nav-cat', title: 'Categories', category: 'Modules', path: '/categories' },
  { id: 'nav-sub', title: 'Subcategories', category: 'Modules', path: '/subcategories' },
  { id: 'nav-pt', title: 'Product Types', category: 'Modules', path: '/product-types' },
  { id: 'nav-prod', title: 'Products', category: 'Modules', path: '/products' },
  { id: 'nav-new', title: 'Create Product', category: 'Modules', path: '/products/new' },
  { id: 'nav-media', title: 'Product Media', category: 'Modules', path: '/media' },
  { id: 'nav-inv', title: 'Inventory', category: 'Modules', path: '/inventory' },
  { id: 'nav-seo', title: 'SEO', category: 'Modules', path: '/seo' },
  { id: 'nav-preview', title: 'Preview', category: 'Modules', path: '/preview' },
  { id: 'nav-settings', title: 'Settings', category: 'Modules', path: '/settings' },
  { id: 'nav-notifs', title: 'Notifications', category: 'Modules', path: '/notifications' },
  { id: 'nav-hero', title: 'Hero Banners', category: 'Modules', path: '/hero-banners' },
];

registerSearchProvider('navigation', (q) =>
  NAV_ITEMS.filter(i => i.title.toLowerCase().includes(q))
);

// Category/subcategory/product-type provider — imports data at search time
registerSearchProvider('catalog', async (q) => {
  const { DEFAULT_CATEGORIES, DEFAULT_SUBCATEGORIES, DEFAULT_PRODUCT_TYPES } = await import('@/config/categories');
  const results: SearchResult[] = [];
  for (const c of DEFAULT_CATEGORIES) {
    if (c.name.toLowerCase().includes(q) || c.slug.includes(q)) {
      results.push({ id: c.id, title: c.name, subtitle: 'Category', category: 'Categories', path: '/categories' });
    }
  }
  for (const s of DEFAULT_SUBCATEGORIES) {
    if (s.name.toLowerCase().includes(q) || s.slug.includes(q)) {
      results.push({ id: s.id, title: s.name, subtitle: 'Subcategory', category: 'Categories', path: '/subcategories' });
    }
  }
  for (const pt of DEFAULT_PRODUCT_TYPES) {
    if (pt.name.toLowerCase().includes(q) || pt.slug.includes(q)) {
      results.push({ id: pt.id, title: pt.name, subtitle: 'Product Type', category: 'Categories', path: '/product-types' });
    }
  }
  return results;
});
