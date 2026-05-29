import React, { useState } from 'react';
import FormSection from '@/components/forms/FormSection';
import FormField from '@/components/forms/FormField';
import type { ProductFormState, ProductVariant, ProductReview, ProductSpecification } from '@/types';
import { TRUST_BADGE_OPTIONS } from '@/types';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Trash2, Upload, GripVertical, Star, Eye, ImageIcon } from 'lucide-react';
import { calcDiscountPercent } from '@/utils/slug';

// Common color presets for auto-fill
const COLOR_PRESETS: Record<string, string> = {
  '#000000': 'Black', '#ffffff': 'White', '#ff0000': 'Red', '#00ff00': 'Green',
  '#0000ff': 'Blue', '#1f3a68': 'Navy', '#f3d4c6': 'Nude', '#808080': 'Grey',
  '#ffd700': 'Gold', '#c0c0c0': 'Silver', '#8b4513': 'Brown', '#ffc0cb': 'Pink',
  '#800080': 'Purple', '#ffa500': 'Orange', '#f5f5dc': 'Beige', '#00ffff': 'Cyan',
};

function getColorName(hex: string): string {
  const normalized = hex.toLowerCase();
  return COLOR_PRESETS[normalized] || '';
}

interface ProductFormProps {
  form: ProductFormState;
  updateBasic: (field: string, value: any) => void;
  addSpecification: (s: ProductSpecification) => void;
  removeSpecification: (id: string) => void;
  updateSpecification: (id: string, updates: Partial<ProductSpecification>) => void;
  setCareInstructions: (items: string[]) => void;
  setTrustBadges: (badges: string[]) => void;
  addVariant: (v: ProductVariant) => void;
  removeVariant: (id: string) => void;
  updateVariant: (id: string, updates: Partial<ProductVariant>) => void;
  updateDetails: (field: string, value: string) => void;
  updateSeo: (field: string, value: string) => void;
  addReview: (r: ProductReview) => void;
  removeReview: (id: string) => void;
  onSaveDraft: () => void;
  onPublish: () => void;
  onPreview: () => void;
  categoryName: string;
  subcategoryName: string;
  productTypeName: string;
}

export default function ProductForm({
  form, updateBasic,
  addSpecification, removeSpecification, updateSpecification,
  setCareInstructions, setTrustBadges,
  addVariant, removeVariant, updateVariant,
  updateDetails, updateSeo,
  addReview, removeReview,
  onSaveDraft, onPublish, onPreview,
  categoryName, subcategoryName, productTypeName,
}: ProductFormProps) {
  const [activeTab, setActiveTab] = useState('basic');

  const discountKwd = calcDiscountPercent(form.basic.base_price_kwd || 0, form.basic.compare_price_kwd || 0);
  const discountInr = calcDiscountPercent(form.basic.base_price_inr || 0, form.basic.compare_price_inr || 0);

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-muted w-full justify-start overflow-x-auto flex-wrap h-auto gap-1 p-1">
          {['basic', 'pricing', 'variants', 'content', 'reviews', 'seo'].map(tab => (
            <TabsTrigger key={tab} value={tab} className="capitalize text-xs">
              {tab === 'basic' ? 'Basic Info' : tab}
            </TabsTrigger>
          ))}
        </TabsList>

        {/* BASIC INFO */}
        <TabsContent value="basic" className="space-y-4 mt-4">
          <FormSection title="Basic Information" description="Core product details">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField label="Product Name" required>
                <Input value={form.basic.name || ''} onChange={e => updateBasic('name', e.target.value)} placeholder="e.g. Classic Polo Shirt" />
              </FormField>
              <FormField label="Slug" hint="Auto-generated from name">
                <Input value={form.basic.slug || ''} onChange={e => updateBasic('slug', e.target.value)} className="font-mono text-sm" />
              </FormField>
              <FormField label="Brand" required>
                <Input value={form.basic.brand || ''} onChange={e => updateBasic('brand', e.target.value)} placeholder="e.g. Mayar" />
              </FormField>
              <FormField label="SKU">
                <Input value={form.basic.sku || ''} onChange={e => updateBasic('sku', e.target.value)} placeholder="Auto or manual" />
              </FormField>
              <FormField label="Category">
                <Input value={categoryName} disabled className="bg-muted" />
              </FormField>
              <FormField label="Subcategory">
                <Input value={subcategoryName} disabled className="bg-muted" />
              </FormField>
              <FormField label="Product Type">
                <Input value={productTypeName} disabled className="bg-muted" />
              </FormField>
              <FormField label="Status">
                <Select value={form.basic.status || 'draft'} onValueChange={v => updateBasic('status', v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
              </FormField>
            </div>
            <div className="mt-4">
              <FormField label="Short Description">
                <Textarea value={form.basic.short_description || ''} onChange={e => updateBasic('short_description', e.target.value)} rows={2} placeholder="Brief product summary" />
              </FormField>
            </div>
            <div className="mt-4">
              <FormField label="Full Description">
                <Textarea value={form.basic.full_description || ''} onChange={e => updateBasic('full_description', e.target.value)} rows={5} placeholder="Detailed product description" />
              </FormField>
            </div>
            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { key: 'is_featured', label: 'Featured' },
                { key: 'is_new', label: 'New Arrival' },
                { key: 'is_best_seller', label: 'Best Seller' },
                { key: 'is_on_sale', label: 'On Sale' },
              ].map(toggle => (
                <div key={toggle.key} className="flex items-center gap-2">
                  <Switch
                    checked={!!form.basic[toggle.key as keyof typeof form.basic]}
                    onCheckedChange={v => updateBasic(toggle.key, v)}
                  />
                  <span className="text-sm text-foreground">{toggle.label}</span>
                </div>
              ))}
            </div>
          </FormSection>

          {/* General Attributes - moved from removed Attributes tab */}
          <FormSection title="Product Attributes">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <FormField label="Gender">
                <Select value={form.basic.gender || 'unisex'} onValueChange={v => updateBasic('gender', v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="men">Men</SelectItem>
                    <SelectItem value="women">Women</SelectItem>
                    <SelectItem value="unisex">Unisex</SelectItem>
                  </SelectContent>
                </Select>
              </FormField>
              <FormField label="Material">
                <Input value={form.basic.material || ''} onChange={e => updateBasic('material', e.target.value)} placeholder="e.g. 100% Cotton" />
              </FormField>
              <FormField label="Fit">
                <Input value={form.basic.fit || ''} onChange={e => updateBasic('fit', e.target.value)} placeholder="e.g. Regular, Slim" />
              </FormField>
              <FormField label="Sleeve Type">
                <Input value={form.basic.sleeve_type || ''} onChange={e => updateBasic('sleeve_type', e.target.value)} placeholder="e.g. Short Sleeve" />
              </FormField>
              <FormField label="Pattern">
                <Input value={form.basic.pattern || ''} onChange={e => updateBasic('pattern', e.target.value)} placeholder="e.g. Solid, Striped" />
              </FormField>
              <FormField label="Barcode">
                <Input value={form.basic.barcode || ''} onChange={e => updateBasic('barcode', e.target.value)} placeholder="EAN/UPC" />
              </FormField>
            </div>
          </FormSection>

          {/* Trust Badges */}
          <FormSection title="Trust Highlights" description="Select storefront trust badges to display">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {TRUST_BADGE_OPTIONS.map(badge => (
                <label key={badge.key} className="flex items-center gap-3 rounded-md border border-border p-3 bg-background cursor-pointer hover:border-primary/50 transition-colors">
                  <Checkbox
                    checked={form.trustBadges.includes(badge.key)}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setTrustBadges([...form.trustBadges, badge.key]);
                      } else {
                        setTrustBadges(form.trustBadges.filter(b => b !== badge.key));
                      }
                    }}
                  />
                  <div>
                    <p className="text-sm font-medium text-foreground">{badge.label}</p>
                    <p className="text-xs text-muted-foreground">{badge.description}</p>
                  </div>
                </label>
              ))}
            </div>
          </FormSection>
        </TabsContent>

        {/* PRICING */}
        <TabsContent value="pricing" className="space-y-4 mt-4">
          <FormSection title="Base Pricing" description="Set base prices. Variants can override these.">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField label="Base Price (KWD)" required>
                <Input type="number" step="0.01" value={form.basic.base_price_kwd || ''} onChange={e => updateBasic('base_price_kwd', parseFloat(e.target.value) || 0)} />
              </FormField>
              <FormField label="Compare At Price (KWD)">
                <Input type="number" step="0.01" value={form.basic.compare_price_kwd || ''} onChange={e => updateBasic('compare_price_kwd', parseFloat(e.target.value) || 0)} />
              </FormField>
              <FormField label="Base Price (INR)">
                <Input type="number" step="0.01" value={form.basic.base_price_inr || ''} onChange={e => updateBasic('base_price_inr', parseFloat(e.target.value) || 0)} />
              </FormField>
              <FormField label="Compare At Price (INR)">
                <Input type="number" step="0.01" value={form.basic.compare_price_inr || ''} onChange={e => updateBasic('compare_price_inr', parseFloat(e.target.value) || 0)} />
              </FormField>
            </div>
            {(discountKwd > 0 || discountInr > 0) && (
              <div className="mt-3 flex gap-4">
                {discountKwd > 0 && <span className="rounded bg-primary/10 px-2 py-1 text-xs font-semibold text-primary">{discountKwd}% off (KWD)</span>}
                {discountInr > 0 && <span className="rounded bg-primary/10 px-2 py-1 text-xs font-semibold text-primary">{discountInr}% off (INR)</span>}
              </div>
            )}
          </FormSection>

          <FormSection title="Ratings & Reviews Seed" description="For testing / preview">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField label="Overall Rating (0-5)">
                <Input type="number" step="0.1" min="0" max="5" value={form.basic.rating || ''} onChange={e => updateBasic('rating', parseFloat(e.target.value) || 0)} />
              </FormField>
              <FormField label="Review Count">
                <Input type="number" value={form.basic.review_count || ''} onChange={e => updateBasic('review_count', parseInt(e.target.value) || 0)} />
              </FormField>
            </div>
          </FormSection>
        </TabsContent>

        {/* VARIANTS - now the primary source for color, size, image, stock, price */}
        <TabsContent value="variants" className="space-y-4 mt-4">
          <FormSection title="Product Variants" description="Each variant defines a color/size combo with its own image, stock, and pricing. This is the primary source for product options.">
            {form.variants.length > 0 && (
              <div className="space-y-4 mb-4">
                {form.variants.map(v => (
                  <div key={v.id} className="rounded-lg border border-border p-4 bg-background space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <GripVertical className="h-4 w-4 text-muted-foreground cursor-grab" />
                        <span className="text-sm font-semibold text-foreground">
                          {v.color_name || 'Unnamed'} {v.size && `/ ${v.size}`}
                        </span>
                      </div>
                      <button onClick={() => removeVariant(v.id)} className="text-destructive hover:text-destructive/80">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {/* Color */}
                      <FormField label="Color">
                        <div className="flex gap-2 items-center">
                          <input
                            type="color"
                            value={v.color_hex || '#000000'}
                            onChange={e => {
                              const hex = e.target.value;
                              const autoName = getColorName(hex);
                              updateVariant(v.id, {
                                color_hex: hex,
                                ...(autoName ? { color_name: autoName } : {}),
                              });
                            }}
                            className="h-8 w-8 rounded border-0 cursor-pointer shrink-0"
                          />
                          <Input
                            value={v.color_name}
                            onChange={e => updateVariant(v.id, { color_name: e.target.value })}
                            placeholder="Color name"
                            className="flex-1"
                          />
                        </div>
                      </FormField>
                      <FormField label="Size">
                        <Input value={v.size} onChange={e => updateVariant(v.id, { size: e.target.value })} placeholder="XS, S, M, L..." />
                      </FormField>
                      <FormField label="SKU">
                        <Input value={v.sku} onChange={e => updateVariant(v.id, { sku: e.target.value })} placeholder="Variant SKU" />
                      </FormField>
                      <FormField label="Stock">
                        <Input type="number" value={v.stock} onChange={e => updateVariant(v.id, { stock: parseInt(e.target.value) || 0 })} />
                      </FormField>
                      <FormField label="Price KWD">
                        <Input type="number" step="0.01" value={v.price_kwd} onChange={e => updateVariant(v.id, { price_kwd: parseFloat(e.target.value) || 0 })} />
                      </FormField>
                      <FormField label="Price INR">
                        <Input type="number" step="0.01" value={v.price_inr} onChange={e => updateVariant(v.id, { price_inr: parseFloat(e.target.value) || 0 })} />
                      </FormField>
                    </div>

                    {/* Variant Image */}
                    <div>
                      <p className="text-xs font-medium text-foreground mb-2">Variant Image</p>
                      <div className="flex items-center gap-4">
                        {v.image_url ? (
                          <div className="relative h-20 w-20 rounded-lg border border-border overflow-hidden bg-muted group">
                            <img src={v.image_url} alt={v.color_name} className="h-full w-full object-cover" />
                            <button
                              onClick={() => updateVariant(v.id, { image_url: '', image_file: undefined })}
                              className="absolute inset-0 bg-destructive/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        ) : (
                          <label className="flex h-20 w-20 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/50 text-muted-foreground hover:border-primary hover:text-primary transition-colors">
                            <ImageIcon className="h-5 w-5 mb-0.5" />
                            <span className="text-[10px]">Upload</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={e => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  updateVariant(v.id, {
                                    image_url: URL.createObjectURL(file),
                                    image_file: file,
                                  });
                                }
                              }}
                            />
                          </label>
                        )}
                        <p className="text-xs text-muted-foreground">Upload an image for this variant. Used in storefront gallery when this color/size is selected.</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={() => addVariant({
                id: crypto.randomUUID(),
                product_id: '',
                color_name: '',
                color_hex: '#000000',
                size: '',
                sku: '',
                stock: 0,
                price_kwd: form.basic.base_price_kwd || 0,
                price_inr: form.basic.base_price_inr || 0,
                compare_price_kwd: form.basic.compare_price_kwd || 0,
                compare_price_inr: form.basic.compare_price_inr || 0,
                image_url: '',
              })}
            >
              <Plus className="h-4 w-4 mr-1" /> Add Variant
            </Button>
          </FormSection>
        </TabsContent>

        {/* CONTENT */}
        <TabsContent value="content" className="space-y-4 mt-4">
          <FormSection title="Description" description="Main product description for storefront">
            <Textarea value={form.details.description || ''} onChange={e => updateDetails('description', e.target.value)} rows={5} placeholder="Enter product description..." />
          </FormSection>

          <FormSection title="Specifications" description="Key-value specification rows displayed in accordion">
            <div className="space-y-2 mb-4">
              {form.specifications.map(spec => (
                <div key={spec.id} className="flex items-center gap-3">
                  <Input value={spec.label} onChange={e => updateSpecification(spec.id, { label: e.target.value })} placeholder="Label (e.g. Material)" className="flex-1" />
                  <Input value={spec.value} onChange={e => updateSpecification(spec.id, { value: e.target.value })} placeholder="Value (e.g. Premium Cotton)" className="flex-1" />
                  <button onClick={() => removeSpecification(spec.id)} className="text-destructive hover:text-destructive/80 shrink-0" disabled={form.specifications.length <= 1}>
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
            <Button variant="outline" size="sm" onClick={() => addSpecification({ id: crypto.randomUUID(), label: '', value: '' })}>
              <Plus className="h-4 w-4 mr-1" /> Add Row
            </Button>
          </FormSection>

          <FormSection title="Shipping & Returns" description="Shipping policy and return details">
            <Textarea value={form.details.shipping_returns || ''} onChange={e => updateDetails('shipping_returns', e.target.value)} rows={4} placeholder="e.g. Free delivery on orders above KWD 20..." />
          </FormSection>

          <FormSection title="Care Instructions" description="Add bullet-point care instructions">
            <div className="space-y-2 mb-4">
              {form.careInstructions.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <span className="text-muted-foreground text-sm shrink-0">•</span>
                  <Input
                    value={item}
                    onChange={e => {
                      const updated = [...form.careInstructions];
                      updated[idx] = e.target.value;
                      setCareInstructions(updated);
                    }}
                    placeholder="e.g. Hand wash only"
                    className="flex-1"
                  />
                  <button
                    onClick={() => {
                      const updated = form.careInstructions.filter((_, i) => i !== idx);
                      setCareInstructions(updated.length === 0 ? [''] : updated);
                    }}
                    className="text-destructive hover:text-destructive/80 shrink-0"
                    disabled={form.careInstructions.length <= 1}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
            <Button variant="outline" size="sm" onClick={() => setCareInstructions([...form.careInstructions, ''])}>
              <Plus className="h-4 w-4 mr-1" /> Add Instruction
            </Button>
          </FormSection>
        </TabsContent>

        {/* REVIEWS */}
        <TabsContent value="reviews" className="space-y-4 mt-4">
          <FormSection title="Sample Reviews" description="Seed reviews for testing preview">
            {form.reviews.map(r => (
              <div key={r.id} className="rounded-md border border-border p-3 bg-background mb-3">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex">
                      {[1,2,3,4,5].map(s => (
                        <Star key={s} className={`h-3 w-3 ${s <= r.rating ? 'fill-warning text-warning' : 'text-muted-foreground'}`} />
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground">{r.author} • {r.date}</span>
                    {r.verified_purchase && <span className="text-[10px] bg-success/10 text-success px-1 rounded">Verified</span>}
                  </div>
                  <button onClick={() => removeReview(r.id)} className="text-destructive"><Trash2 className="h-3 w-3" /></button>
                </div>
                <p className="text-sm text-foreground">{r.text}</p>
              </div>
            ))}
            <Button
              variant="outline"
              size="sm"
              onClick={() => addReview({
                id: crypto.randomUUID(),
                product_id: '',
                author: 'Test User',
                date: new Date().toISOString().split('T')[0],
                text: '',
                rating: 5,
                verified_purchase: true,
              })}
            >
              <Plus className="h-4 w-4 mr-1" /> Add Review
            </Button>
          </FormSection>
        </TabsContent>

        {/* SEO */}
        <TabsContent value="seo" className="space-y-4 mt-4">
          <FormSection title="SEO Metadata" description="Search engine optimization">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField label="Meta Title">
                <Input value={form.seo.meta_title || ''} onChange={e => updateSeo('meta_title', e.target.value)} />
              </FormField>
              <FormField label="Canonical URL">
                <Input value={form.seo.canonical_url || ''} onChange={e => updateSeo('canonical_url', e.target.value)} />
              </FormField>
              <FormField label="Meta Keywords" className="md:col-span-2">
                <Input value={form.seo.meta_keywords || ''} onChange={e => updateSeo('meta_keywords', e.target.value)} placeholder="Comma-separated keywords" />
              </FormField>
              <FormField label="Meta Description" className="md:col-span-2">
                <Textarea value={form.seo.meta_description || ''} onChange={e => updateSeo('meta_description', e.target.value)} rows={2} />
              </FormField>
              <FormField label="OG Title">
                <Input value={form.seo.og_title || ''} onChange={e => updateSeo('og_title', e.target.value)} />
              </FormField>
              <FormField label="OG Image URL">
                <Input value={form.seo.og_image || ''} onChange={e => updateSeo('og_image', e.target.value)} />
              </FormField>
              <FormField label="OG Description" className="md:col-span-2">
                <Textarea value={form.seo.og_description || ''} onChange={e => updateSeo('og_description', e.target.value)} rows={2} />
              </FormField>
              <FormField label="Twitter Title">
                <Input value={form.seo.twitter_title || ''} onChange={e => updateSeo('twitter_title', e.target.value)} />
              </FormField>
              <FormField label="Twitter Description">
                <Input value={form.seo.twitter_description || ''} onChange={e => updateSeo('twitter_description', e.target.value)} />
              </FormField>
            </div>
            {(form.seo.meta_title || form.basic.name) && (
              <div className="mt-4 rounded-md border border-border p-4 bg-background">
                <p className="text-xs text-muted-foreground mb-2">Search Preview</p>
                <p className="text-[#1a0dab] text-base font-medium truncate">{form.seo.meta_title || form.basic.name}</p>
                <p className="text-[#006621] text-xs truncate">{form.seo.canonical_url || `https://mayarshop.com/products/${form.basic.slug || ''}`}</p>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{form.seo.meta_description || form.basic.short_description || ''}</p>
              </div>
            )}
          </FormSection>
        </TabsContent>
      </Tabs>

      {/* Sticky action bar */}
      <div className="sticky bottom-0 z-10 flex items-center justify-between rounded-lg border border-border bg-card p-4 shadow-lg">
        <div className="text-sm text-muted-foreground">
          Status: <span className="font-medium text-foreground capitalize">{form.basic.status || 'draft'}</span>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={onSaveDraft}>Save Draft</Button>
          <Button variant="outline" size="sm" onClick={onPreview}>
            <Eye className="h-4 w-4 mr-1" /> Preview
          </Button>
          <Button size="sm" onClick={onPublish}>Publish Product</Button>
        </div>
      </div>
    </div>
  );
}
