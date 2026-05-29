import type { PromoBannerItem } from '@/types/promoBanner';
import { registerSearchProvider } from './searchService';

let items: PromoBannerItem[] = [
  { id: 'pb-1', internal_name: 'Summer Collection', layout_type: 'small', label_en: 'NEW SEASON', label_ar: 'موسم جديد', title_en: 'Summer Collection', title_ar: 'مجموعة الصيف', cta_text_en: 'Shop now', cta_text_ar: 'تسوق الآن', desktop_image_url: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200&h=512&fit=crop', mobile_image_url: '', alt_text: 'Summer Collection', link_type: 'category', category_id: 'cat-1', subcategory_id: '', product_type_id: '', product_id: '', custom_url: '', sort_order: 1, is_active: true, is_published: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'pb-2', internal_name: 'Accessories Sale', layout_type: 'small', label_en: 'UP TO 50% OFF', label_ar: 'خصم حتى 50%', title_en: 'Accessories Sale', title_ar: 'تخفيضات الاكسسوارات', cta_text_en: 'Explore', cta_text_ar: 'استكشف', desktop_image_url: 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=1200&h=512&fit=crop', mobile_image_url: '', alt_text: 'Accessories Sale', link_type: 'category', category_id: 'cat-4', subcategory_id: '', product_type_id: '', product_id: '', custom_url: '', sort_order: 2, is_active: true, is_published: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 'pb-3', internal_name: 'Fragrance World', layout_type: 'large', label_en: 'LUXURY FRAGRANCES', label_ar: 'عطور فاخرة', title_en: 'Discover Our Signature Scents', title_ar: 'اكتشف عطورنا المميزة', cta_text_en: 'Shop fragrances', cta_text_ar: 'تسوق العطور', desktop_image_url: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=1200&h=512&fit=crop', mobile_image_url: '', alt_text: 'Fragrance collection', link_type: 'category', category_id: 'cat-6', subcategory_id: '', product_type_id: '', product_id: '', custom_url: '', sort_order: 3, is_active: true, is_published: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
];

export const promoBannerService = {
  async getItems(): Promise<PromoBannerItem[]> {
    return [...items].sort((a, b) => a.sort_order - b.sort_order);
  },
  async getActiveItems(): Promise<PromoBannerItem[]> {
    return items.filter(i => i.is_active && i.is_published).sort((a, b) => a.sort_order - b.sort_order);
  },
  async getItemById(id: string): Promise<PromoBannerItem | undefined> {
    return items.find(i => i.id === id);
  },
  async createItem(data: Omit<PromoBannerItem, 'id' | 'created_at' | 'updated_at'>): Promise<PromoBannerItem> {
    const item: PromoBannerItem = { ...data, id: crypto.randomUUID(), created_at: new Date().toISOString(), updated_at: new Date().toISOString() };
    items.push(item);
    return item;
  },
  async updateItem(id: string, data: Partial<PromoBannerItem>): Promise<PromoBannerItem | undefined> {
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

registerSearchProvider('promo-banners', (q) =>
  items
    .filter(i => i.internal_name.toLowerCase().includes(q) || i.title_en.toLowerCase().includes(q) || i.label_en.toLowerCase().includes(q))
    .map(i => ({ id: i.id, title: i.internal_name, subtitle: `${i.layout_type === 'large' ? 'Large' : 'Small'} · ${i.is_published ? 'Published' : 'Draft'}`, category: 'Promo Banners', path: '/promo-banners' }))
);
