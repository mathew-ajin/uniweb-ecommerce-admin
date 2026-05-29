import type { Category, Subcategory, ProductType, Product, ProductFormState, ProductVariant, ProductImage, ProductReview, ProductSpecification, SeoMetadata, ProductDetailBlock } from '@/types';
import { DEFAULT_CATEGORIES, DEFAULT_SUBCATEGORIES, DEFAULT_PRODUCT_TYPES } from '@/config/categories';

// In-memory mutable stores until Supabase is connected
let categories: Category[] = [...DEFAULT_CATEGORIES];
let subcategories: Subcategory[] = [...DEFAULT_SUBCATEGORIES];
let productTypes: ProductType[] = [...DEFAULT_PRODUCT_TYPES];

// Full product store: keyed by product id, stores complete form state
interface StoredProduct {
  product: Product;
  formState: ProductFormState;
}
let productStore: StoredProduct[] = [];

export const categoryService = {
  async getCategories(): Promise<Category[]> {
    return categories;
  },
  async getCategoryById(id: string): Promise<Category | undefined> {
    return categories.find(c => c.id === id);
  },
  async createCategory(data: Omit<Category, 'id' | 'created_at'>): Promise<Category> {
    const cat: Category = {
      ...data,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
    };
    categories.push(cat);
    return cat;
  },
  async updateCategory(id: string, data: Partial<Category>): Promise<Category | undefined> {
    const idx = categories.findIndex(c => c.id === id);
    if (idx === -1) return undefined;
    categories[idx] = { ...categories[idx], ...data };
    return categories[idx];
  },
  async deleteCategory(id: string): Promise<boolean> {
    const idx = categories.findIndex(c => c.id === id);
    if (idx === -1) return false;
    categories[idx] = { ...categories[idx], status: 'inactive' };
    return true;
  },
};

export const subcategoryService = {
  async getSubcategories(categoryId?: string): Promise<Subcategory[]> {
    if (categoryId) {
      return subcategories.filter(s => s.category_id === categoryId);
    }
    return subcategories;
  },
  async getSubcategoryById(id: string): Promise<Subcategory | undefined> {
    return subcategories.find(s => s.id === id);
  },
  async createSubcategory(data: Omit<Subcategory, 'id'>): Promise<Subcategory> {
    const sub: Subcategory = { ...data, id: crypto.randomUUID() };
    subcategories.push(sub);
    return sub;
  },
  async updateSubcategory(id: string, data: Partial<Subcategory>): Promise<Subcategory | undefined> {
    const idx = subcategories.findIndex(s => s.id === id);
    if (idx === -1) return undefined;
    subcategories[idx] = { ...subcategories[idx], ...data };
    return subcategories[idx];
  },
  async deleteSubcategory(id: string): Promise<boolean> {
    const idx = subcategories.findIndex(s => s.id === id);
    if (idx === -1) return false;
    subcategories[idx] = { ...subcategories[idx], status: 'inactive' };
    return true;
  },
};

export const productTypeService = {
  async getProductTypes(subcategoryId?: string): Promise<ProductType[]> {
    if (subcategoryId) {
      return productTypes.filter(p => p.subcategory_id === subcategoryId);
    }
    return productTypes;
  },
  async getProductTypeById(id: string): Promise<ProductType | undefined> {
    return productTypes.find(p => p.id === id);
  },
  async createProductType(data: Omit<ProductType, 'id'>): Promise<ProductType> {
    const pt: ProductType = { ...data, id: crypto.randomUUID() };
    productTypes.push(pt);
    return pt;
  },
  async updateProductType(id: string, data: Partial<ProductType>): Promise<ProductType | undefined> {
    const idx = productTypes.findIndex(p => p.id === id);
    if (idx === -1) return undefined;
    productTypes[idx] = { ...productTypes[idx], ...data };
    return productTypes[idx];
  },
  async deleteProductType(id: string): Promise<boolean> {
    const idx = productTypes.findIndex(p => p.id === id);
    if (idx === -1) return false;
    productTypes[idx] = { ...productTypes[idx], status: 'inactive' };
    return true;
  },
};

export const productService = {
  async getProducts(): Promise<Product[]> {
    return productStore.map(s => s.product);
  },
  async getProductById(id: string): Promise<Product | undefined> {
    return productStore.find(s => s.product.id === id)?.product;
  },
  async getProductFormState(id: string): Promise<ProductFormState | undefined> {
    return productStore.find(s => s.product.id === id)?.formState;
  },
  async createProduct(form: ProductFormState): Promise<Product> {
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    const totalStock = form.variants.reduce((sum, v) => sum + (v.stock || 0), 0);
    const primaryVariant = form.variants[0];
    const primaryImage = form.variants.find(v => v.image_url)?.image_url || '';

    const product: Product = {
      id,
      category_id: form.basic.category_id || '',
      subcategory_id: form.basic.subcategory_id || '',
      product_type_id: form.basic.product_type_id || '',
      name: form.basic.name || '',
      slug: form.basic.slug || '',
      brand: form.basic.brand || '',
      sku: form.basic.sku || primaryVariant?.sku || '',
      short_description: form.basic.short_description || '',
      full_description: form.basic.full_description || '',
      status: (form.basic.status as any) || 'draft',
      is_featured: form.basic.is_featured || false,
      is_new: form.basic.is_new || false,
      is_best_seller: form.basic.is_best_seller || false,
      is_on_sale: form.basic.is_on_sale || false,
      gender: (form.basic.gender as any) || 'unisex',
      base_price_kwd: form.basic.base_price_kwd || primaryVariant?.price_kwd || 0,
      base_price_inr: form.basic.base_price_inr || primaryVariant?.price_inr || 0,
      compare_price_kwd: form.basic.compare_price_kwd || 0,
      compare_price_inr: form.basic.compare_price_inr || 0,
      stock_status: totalStock > 0 ? 'in_stock' : 'out_of_stock',
      stock_quantity: totalStock,
      low_stock_threshold: form.basic.low_stock_threshold || 5,
      barcode: form.basic.barcode || '',
      material: form.basic.material || '',
      fit: form.basic.fit || '',
      sleeve_type: form.basic.sleeve_type || '',
      pattern: form.basic.pattern || '',
      fragrance_type: form.basic.fragrance_type || '',
      volume_ml: form.basic.volume_ml || '',
      watch_movement: form.basic.watch_movement || '',
      strap_type: form.basic.strap_type || '',
      rating: form.basic.rating || 0,
      review_count: form.basic.review_count || 0,
      primary_image: primaryImage,
      created_at: now,
      updated_at: now,
    };

    // Store variants with product_id
    const storedForm: ProductFormState = {
      ...form,
      variants: form.variants.map(v => ({ ...v, product_id: id })),
      images: form.images.map(img => ({ ...img, product_id: id })),
      reviews: form.reviews.map(r => ({ ...r, product_id: id })),
    };

    productStore.push({ product, formState: storedForm });
    return product;
  },
  async updateProduct(id: string, form: ProductFormState): Promise<Product | undefined> {
    const idx = productStore.findIndex(s => s.product.id === id);
    if (idx === -1) return undefined;
    const now = new Date().toISOString();
    const totalStock = form.variants.reduce((sum, v) => sum + (v.stock || 0), 0);
    const primaryVariant = form.variants[0];
    const primaryImage = form.variants.find(v => v.image_url)?.image_url || '';

    const product: Product = {
      ...productStore[idx].product,
      category_id: form.basic.category_id || '',
      subcategory_id: form.basic.subcategory_id || '',
      product_type_id: form.basic.product_type_id || '',
      name: form.basic.name || '',
      slug: form.basic.slug || '',
      brand: form.basic.brand || '',
      sku: form.basic.sku || primaryVariant?.sku || '',
      short_description: form.basic.short_description || '',
      full_description: form.basic.full_description || '',
      status: (form.basic.status as any) || 'draft',
      is_featured: form.basic.is_featured || false,
      is_new: form.basic.is_new || false,
      is_best_seller: form.basic.is_best_seller || false,
      is_on_sale: form.basic.is_on_sale || false,
      gender: (form.basic.gender as any) || 'unisex',
      base_price_kwd: form.basic.base_price_kwd || primaryVariant?.price_kwd || 0,
      base_price_inr: form.basic.base_price_inr || primaryVariant?.price_inr || 0,
      compare_price_kwd: form.basic.compare_price_kwd || 0,
      compare_price_inr: form.basic.compare_price_inr || 0,
      stock_status: totalStock > 0 ? 'in_stock' : 'out_of_stock',
      stock_quantity: totalStock,
      low_stock_threshold: form.basic.low_stock_threshold || 5,
      barcode: form.basic.barcode || '',
      material: form.basic.material || '',
      fit: form.basic.fit || '',
      sleeve_type: form.basic.sleeve_type || '',
      pattern: form.basic.pattern || '',
      fragrance_type: form.basic.fragrance_type || '',
      volume_ml: form.basic.volume_ml || '',
      watch_movement: form.basic.watch_movement || '',
      strap_type: form.basic.strap_type || '',
      rating: form.basic.rating || 0,
      review_count: form.basic.review_count || 0,
      primary_image: primaryImage,
      updated_at: now,
    };

    const storedForm: ProductFormState = {
      ...form,
      variants: form.variants.map(v => ({ ...v, product_id: id })),
      images: form.images.map(img => ({ ...img, product_id: id })),
      reviews: form.reviews.map(r => ({ ...r, product_id: id })),
    };

    productStore[idx] = { product, formState: storedForm };
    return product;
  },
  async deleteProduct(id: string): Promise<boolean> {
    const idx = productStore.findIndex(s => s.product.id === id);
    if (idx === -1) return false;
    productStore[idx].product.status = 'archived';
    return true;
  },
  async duplicateProduct(id: string): Promise<Product | undefined> {
    const existing = productStore.find(s => s.product.id === id);
    if (!existing) return undefined;
    const newForm: ProductFormState = {
      ...JSON.parse(JSON.stringify(existing.formState)),
      basic: {
        ...existing.formState.basic,
        name: `${existing.formState.basic.name || ''} (Copy)`,
        status: 'draft',
      },
    };
    // Reset IDs for variants
    newForm.variants = newForm.variants.map(v => ({ ...v, id: crypto.randomUUID(), product_id: '' }));
    newForm.images = newForm.images.map(i => ({ ...i, id: crypto.randomUUID(), product_id: '' }));
    newForm.reviews = newForm.reviews.map(r => ({ ...r, id: crypto.randomUUID(), product_id: '' }));
    return productService.createProduct(newForm);
  },
};

export const mediaService = {
  async uploadProductImage(_file: File): Promise<string> {
    return URL.createObjectURL(_file);
  },
};
