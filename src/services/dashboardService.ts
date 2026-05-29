import { productService } from './index';
import { heroBannerService } from './heroBannerService';
import { shopByCategoryService } from './shopByCategoryService';
import { promoBannerService } from './promoBannerService';
import { settingsService } from './settingsService';
import { isSupabaseConnected } from '@/config/supabase';

export interface StatusItem {
  label: string;
  status: 'connected' | 'disconnected' | 'ready' | 'warning' | 'error' | 'pending';
  detail?: string;
}

export interface DashboardStats {
  totalProducts: number;
  activeProducts: number;
  draftProducts: number;
  categories: number;
  subcategories: number;
  productTypes: number;
  heroBanners: number;
  shopByCategoryItems: number;
  promoBanners: number;
  lowStockItems: number;
  productsMissingImages: number;
  productsMissingVariants: number;
  productsMissingSeo: number;
  bannersMissingArabic: number;
}

export interface CatalogHealth {
  total: number;
  active: number;
  draft: number;
  missingVariants: number;
  missingImages: number;
  missingPricing: number;
  zeroStock: number;
}

export const dashboardService = {
  async getStats(): Promise<DashboardStats> {
    const [products, heroBanners, shopItems, promoItems] = await Promise.all([
      productService.getProducts(),
      heroBannerService.getBanners(),
      shopByCategoryService.getItems(),
      promoBannerService.getItems(),
    ]);
    const { DEFAULT_CATEGORIES, DEFAULT_SUBCATEGORIES, DEFAULT_PRODUCT_TYPES } = await import('@/config/categories');

    const active = products.filter(p => p.status === 'active');
    const draft = products.filter(p => p.status === 'draft');
    const lowStock = products.filter(p => p.stock_quantity > 0 && p.stock_quantity <= (p.low_stock_threshold || 5));
    const missingImages = products.filter(p => !p.primary_image);

    return {
      totalProducts: products.length,
      activeProducts: active.length,
      draftProducts: draft.length,
      categories: DEFAULT_CATEGORIES.filter(c => c.status === 'active').length,
      subcategories: DEFAULT_SUBCATEGORIES.filter(s => s.status === 'active').length,
      productTypes: DEFAULT_PRODUCT_TYPES.filter(p => p.status === 'active').length,
      heroBanners: heroBanners.length,
      shopByCategoryItems: shopItems.length,
      promoBanners: promoItems.length,
      lowStockItems: lowStock.length,
      productsMissingImages: missingImages.length,
      productsMissingVariants: 0,
      productsMissingSeo: 0,
      bannersMissingArabic: heroBanners.filter(b => !b.title_ar).length,
    };
  },

  async getCatalogHealth(): Promise<CatalogHealth> {
    const products = await productService.getProducts();
    return {
      total: products.length,
      active: products.filter(p => p.status === 'active').length,
      draft: products.filter(p => p.status === 'draft').length,
      missingVariants: 0,
      missingImages: products.filter(p => !p.primary_image).length,
      missingPricing: products.filter(p => !p.base_price_kwd && !p.base_price_inr).length,
      zeroStock: products.filter(p => p.stock_quantity === 0).length,
    };
  },

  async getTechnicalStatus(): Promise<StatusItem[]> {
    const dbConnected = isSupabaseConnected();
    const featureSettings = await settingsService.getSettings();
    return [
      { label: 'Database', status: dbConnected ? 'connected' : 'disconnected', detail: dbConnected ? 'Supabase connected' : 'Not connected' },
      { label: 'Storage', status: dbConnected ? 'connected' : 'disconnected', detail: dbConnected ? 'Media uploads ready' : 'Not connected' },
      { label: 'CMS Engine', status: 'ready', detail: 'In-memory store active' },
      { label: 'Auth Service', status: 'ready', detail: 'Admin auth active' },
      { label: 'Search Index', status: 'ready', detail: 'Global search ready' },
      { label: 'Notification Service', status: 'ready', detail: 'Notification engine active' },
      { label: 'Arabic Content', status: featureSettings.enableArabic ? 'ready' : 'warning', detail: featureSettings.enableArabic ? 'Enabled' : 'Disabled' },
      { label: 'KWD Currency', status: featureSettings.enableKwd ? 'ready' : 'warning', detail: featureSettings.enableKwd ? 'Enabled' : 'Disabled' },
      { label: 'INR Currency', status: featureSettings.enableInr ? 'ready' : 'warning', detail: featureSettings.enableInr ? 'Enabled' : 'Disabled' },
      { label: 'Payment Gateway', status: 'pending', detail: 'MyFatoorah not configured' },
      { label: 'Checkout Config', status: 'ready', detail: 'Country address rules configured' },
    ];
  },

  async getWarnings(): Promise<string[]> {
    const stats = await this.getStats();
    const warnings: string[] = [];
    if (!isSupabaseConnected()) warnings.push('Database not connected – data is stored in memory only');
    if (!isSupabaseConnected()) warnings.push('Storage not connected – media uploads use browser URLs');
    if (stats.productsMissingImages > 0) warnings.push(`${stats.productsMissingImages} product(s) missing images`);
    if (stats.lowStockItems > 0) warnings.push(`${stats.lowStockItems} product(s) with low stock`);
    if (stats.bannersMissingArabic > 0) warnings.push(`${stats.bannersMissingArabic} banner(s) missing Arabic text`);
    if (stats.draftProducts > 0) warnings.push(`${stats.draftProducts} product(s) still in draft`);
    return warnings;
  },
};
