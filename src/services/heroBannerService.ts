import type { HeroBanner } from '@/types/heroBanner';
import { registerSearchProvider } from './searchService';

let banners: HeroBanner[] = [
  {
    id: 'hb-1',
    banner_name: 'Women\'s Style Edit',
    slug: 'womens-style-edit',
    label_en: 'CURATED SELECTION',
    label_ar: 'مجموعة مختارة',
    title_en: 'Women\'s Style Edit',
    title_ar: 'تشكيلة أزياء النساء',
    description_en: 'Discover the latest collection for women',
    description_ar: 'اكتشفي أحدث المجموعات النسائية',
    cta_text_en: 'Shop now',
    cta_text_ar: 'تسوق الآن',
    current_price_kwd: 12.9,
    old_price_kwd: 18.9,
    current_price_inr: 3499,
    old_price_inr: 4999,
    link_type: 'category',
    category_id: 'cat-1',
    subcategory_id: '',
    product_type_id: '',
    product_id: '',
    custom_url: '',
    desktop_image_url: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=2048&h=868&fit=crop',
    mobile_image_url: '',
    alt_text: 'Women\'s fashion collection',
    sort_order: 1,
    is_active: true,
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'hb-2',
    banner_name: 'Men\'s New Arrivals',
    slug: 'mens-new-arrivals',
    label_en: 'NEW ARRIVALS',
    label_ar: 'وصل حديثاً',
    title_en: 'Men\'s New Arrivals',
    title_ar: 'جديد الرجال',
    description_en: 'Fresh styles for the modern man',
    description_ar: 'أحدث الأنماط للرجل العصري',
    cta_text_en: 'Explore now',
    cta_text_ar: 'استكشف الآن',
    current_price_kwd: 24.5,
    old_price_kwd: null,
    current_price_inr: 6699,
    old_price_inr: null,
    link_type: 'category',
    category_id: 'cat-2',
    subcategory_id: '',
    product_type_id: '',
    product_id: '',
    custom_url: '',
    desktop_image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=2048&h=868&fit=crop',
    mobile_image_url: '',
    alt_text: 'Men\'s fashion new arrivals',
    sort_order: 2,
    is_active: true,
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export const heroBannerService = {
  async getBanners(): Promise<HeroBanner[]> {
    return [...banners].sort((a, b) => a.sort_order - b.sort_order);
  },

  async getActiveBanners(): Promise<HeroBanner[]> {
    return banners
      .filter(b => b.is_active && b.is_published)
      .sort((a, b) => a.sort_order - b.sort_order);
  },

  async getBannerById(id: string): Promise<HeroBanner | undefined> {
    return banners.find(b => b.id === id);
  },

  async createBanner(data: Omit<HeroBanner, 'id' | 'created_at' | 'updated_at'>): Promise<HeroBanner> {
    const banner: HeroBanner = {
      ...data,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    banners.push(banner);
    return banner;
  },

  async updateBanner(id: string, data: Partial<HeroBanner>): Promise<HeroBanner | undefined> {
    const idx = banners.findIndex(b => b.id === id);
    if (idx === -1) return undefined;
    banners[idx] = { ...banners[idx], ...data, updated_at: new Date().toISOString() };
    return banners[idx];
  },

  async deleteBanner(id: string): Promise<boolean> {
    const idx = banners.findIndex(b => b.id === id);
    if (idx === -1) return false;
    banners.splice(idx, 1);
    return true;
  },

  async reorderBanners(orderedIds: string[]): Promise<void> {
    orderedIds.forEach((id, i) => {
      const idx = banners.findIndex(b => b.id === id);
      if (idx !== -1) banners[idx].sort_order = i + 1;
    });
  },
};

// Register with global search
registerSearchProvider('hero-banners', (q) =>
  banners
    .filter(b =>
      b.banner_name.toLowerCase().includes(q) ||
      b.title_en.toLowerCase().includes(q) ||
      b.label_en.toLowerCase().includes(q)
    )
    .map(b => ({
      id: b.id,
      title: b.banner_name,
      subtitle: b.is_published ? 'Published' : 'Draft',
      category: 'Hero Banners',
      path: '/hero-banners',
    }))
);
