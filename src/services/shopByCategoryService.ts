import type { ShopByCategoryItem } from '@/types/shopByCategory';
import { registerSearchProvider } from './searchService';

let items: ShopByCategoryItem[] = [
  { id: 'sbc-1', internal_name: 'Dresses', title_en: 'Dresses', title_ar: 'فساتين', image_url: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop', alt_text: 'Dresses', link_type: 'subcategory', category_id: 'cat-1', subcategory_id: 'sub-1', product_type_id: '', product_id: '', custom_url: '', sort_order: 1, is_active: true, is_published: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'sbc-2', internal_name: 'T-Shirts', title_en: 'T-Shirts', title_ar: 'تيشيرتات', image_url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=800&fit=crop', alt_text: 'T-Shirts', link_type: 'subcategory', category_id: 'cat-2', subcategory_id: 'sub-8', product_type_id: '', product_id: '', custom_url: '', sort_order: 2, is_active: true, is_published: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'sbc-3', internal_name: 'Handbags', title_en: 'Handbags', title_ar: 'حقائب يد', image_url: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=800&fit=crop', alt_text: 'Handbags', link_type: 'subcategory', category_id: 'cat-4', subcategory_id: 'sub-19', product_type_id: '', product_id: '', custom_url: '', sort_order: 3, is_active: true, is_published: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'sbc-4', internal_name: 'Watches', title_en: 'Watches', title_ar: 'ساعات', image_url: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=800&fit=crop', alt_text: 'Watches', link_type: 'category', category_id: 'cat-5', subcategory_id: '', product_type_id: '', product_id: '', custom_url: '', sort_order: 4, is_active: true, is_published: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'sbc-5', internal_name: 'Perfumes', title_en: 'Perfumes', title_ar: 'عطور', image_url: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&h=800&fit=crop', alt_text: 'Perfumes', link_type: 'category', category_id: 'cat-6', subcategory_id: '', product_type_id: '', product_id: '', custom_url: '', sort_order: 5, is_active: true, is_published: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'sbc-6', internal_name: 'Skincare', title_en: 'Skincare', title_ar: 'عناية بالبشرة', image_url: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&h=800&fit=crop', alt_text: 'Skincare', link_type: 'subcategory', category_id: 'cat-3', subcategory_id: 'sub-13', product_type_id: '', product_id: '', custom_url: '', sort_order: 6, is_active: true, is_published: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
];

export const shopByCategoryService = {
  async getItems(): Promise<ShopByCategoryItem[]> {
    return [...items].sort((a, b) => a.sort_order - b.sort_order);
  },
  async getActiveItems(): Promise<ShopByCategoryItem[]> {
    return items.filter(i => i.is_active && i.is_published).sort((a, b) => a.sort_order - b.sort_order);
  },
  async getItemById(id: string): Promise<ShopByCategoryItem | undefined> {
    return items.find(i => i.id === id);
  },
  async createItem(data: Omit<ShopByCategoryItem, 'id' | 'created_at' | 'updated_at'>): Promise<ShopByCategoryItem> {
    const item: ShopByCategoryItem = { ...data, id: crypto.randomUUID(), created_at: new Date().toISOString(), updated_at: new Date().toISOString() };
    items.push(item);
    return item;
  },
  async updateItem(id: string, data: Partial<ShopByCategoryItem>): Promise<ShopByCategoryItem | undefined> {
    const idx = items.findIndex(i => i.id === id);
    if (idx === -1) return undefined;
    items[idx] = { ...items[idx], ...data, updated_at: new Date().toISOString() };
    return items[idx];
  },
  async deleteItem(id: string): Promise<boolean> {
    const idx = items.findIndex(i => i.id === id);
    if (idx === -1) return false;
    items.splice(idx, 1);
    return true;
  },
  async reorderItems(orderedIds: string[]): Promise<void> {
    orderedIds.forEach((id, i) => {
      const idx = items.findIndex(item => item.id === id);
      if (idx !== -1) items[idx].sort_order = i + 1;
    });
  },
};

registerSearchProvider('shop-by-category', (q) =>
  items
    .filter(i => i.internal_name.toLowerCase().includes(q) || i.title_en.toLowerCase().includes(q))
    .map(i => ({ id: i.id, title: i.internal_name, subtitle: i.is_published ? 'Published' : 'Draft', category: 'Shop by Category', path: '/shop-by-category' }))
);
