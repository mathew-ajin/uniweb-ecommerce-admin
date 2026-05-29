import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import FormSection from '@/components/forms/FormSection';
import FormField from '@/components/forms/FormField';
import type { PromoBannerItem } from '@/types/promoBanner';
import { INITIAL_PROMO_BANNER } from '@/types/promoBanner';
import { DEFAULT_CATEGORIES, DEFAULT_SUBCATEGORIES, DEFAULT_PRODUCT_TYPES } from '@/config/categories';
import { Upload, Image as ImageIcon } from 'lucide-react';

interface Props {
  initial: PromoBannerItem | null;
  onSave: (data: Omit<PromoBannerItem, 'id' | 'created_at' | 'updated_at'>) => void;
  onCancel: () => void;
}

export default function PromoBannerForm({ initial, onSave, onCancel }: Props) {
  const [form, setForm] = useState<Omit<PromoBannerItem, 'id' | 'created_at' | 'updated_at'>>(
    initial ? { ...initial } : { ...INITIAL_PROMO_BANNER }
  );
  const [previewLang, setPreviewLang] = useState<'en' | 'ar'>('en');

  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm(prev => ({ ...prev, [k]: v }));

  const filteredSubs = DEFAULT_SUBCATEGORIES.filter(s => !form.category_id || s.category_id === form.category_id);
  const filteredPTs = DEFAULT_PRODUCT_TYPES.filter(pt => !form.subcategory_id || pt.subcategory_id === form.subcategory_id);

  const handleDesktopUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) set('desktop_image_url', URL.createObjectURL(file));
  };
  const handleMobileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) set('mobile_image_url', URL.createObjectURL(file));
  };

  const pLabel = previewLang === 'ar' ? form.label_ar : form.label_en;
  const pTitle = previewLang === 'ar' ? form.title_ar : form.title_en;
  const pCta = previewLang === 'ar' ? form.cta_text_ar : form.cta_text_en;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      {/* Form – 3 cols */}
      <div className="lg:col-span-3 space-y-5">
        <FormSection title="Basic Info">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Internal Name" required>
                <Input value={form.internal_name} onChange={e => set('internal_name', e.target.value)} placeholder="Summer Collection" />
              </FormField>
              <FormField label="Layout Type" required>
                <Select value={form.layout_type} onValueChange={v => set('layout_type', v as any)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="small">Small Banner</SelectItem>
                    <SelectItem value="large">Large Banner</SelectItem>
                  </SelectContent>
                </Select>
              </FormField>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField label="Sort Order">
                <Input type="number" value={form.sort_order} onChange={e => set('sort_order', +e.target.value)} />
              </FormField>
              <div className="flex items-center gap-6 pt-6">
                <div className="flex items-center gap-2">
                  <Switch checked={form.is_active} onCheckedChange={v => set('is_active', v)} />
                  <Label className="text-sm">Active</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Switch checked={form.is_published} onCheckedChange={v => set('is_published', v)} />
                  <Label className="text-sm">Published</Label>
                </div>
              </div>
            </div>
          </div>
        </FormSection>

        <FormSection title="Content" description="Bilingual label, title, and CTA text">
          <Tabs defaultValue="en" className="w-full">
            <TabsList className="mb-3"><TabsTrigger value="en">English</TabsTrigger><TabsTrigger value="ar">العربية</TabsTrigger></TabsList>
            <TabsContent value="en" className="space-y-4">
              <FormField label="Label / Eyebrow (EN)">
                <Input value={form.label_en} onChange={e => set('label_en', e.target.value)} placeholder="NEW SEASON" />
              </FormField>
              <FormField label="Title (EN)" required>
                <Input value={form.title_en} onChange={e => set('title_en', e.target.value)} placeholder="Summer Collection" />
              </FormField>
              <FormField label="CTA Button Text (EN)">
                <Input value={form.cta_text_en} onChange={e => set('cta_text_en', e.target.value)} placeholder="Shop now" />
              </FormField>
            </TabsContent>
            <TabsContent value="ar" className="space-y-4">
              <FormField label="Label / Eyebrow (AR)">
                <Input value={form.label_ar} onChange={e => set('label_ar', e.target.value)} placeholder="موسم جديد" dir="rtl" />
              </FormField>
              <FormField label="Title (AR)">
                <Input value={form.title_ar} onChange={e => set('title_ar', e.target.value)} placeholder="مجموعة الصيف" dir="rtl" />
              </FormField>
              <FormField label="CTA Button Text (AR)">
                <Input value={form.cta_text_ar} onChange={e => set('cta_text_ar', e.target.value)} placeholder="تسوق الآن" dir="rtl" />
              </FormField>
            </TabsContent>
          </Tabs>
        </FormSection>

        <FormSection title="Media" description="Upload banner images for desktop and mobile">
          <div className="space-y-4">
            <div>
              <Label className="text-sm font-medium mb-1.5 block">Desktop Image</Label>
              <div className="border-2 border-dashed border-border rounded-lg p-4 text-center">
                {form.desktop_image_url ? (
                  <div className="space-y-2">
                    <img src={form.desktop_image_url} alt={form.alt_text} className="w-full h-32 rounded object-cover" />
                    <Button size="sm" variant="outline" onClick={() => set('desktop_image_url', '')}>Remove</Button>
                  </div>
                ) : (
                  <label className="cursor-pointer flex flex-col items-center gap-2 py-3">
                    <Upload className="h-7 w-7 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Upload desktop banner</span>
                    <span className="text-xs text-muted-foreground/70">Recommended: 1200 × 512 px</span>
                    <input type="file" accept="image/*" className="hidden" onChange={handleDesktopUpload} />
                  </label>
                )}
              </div>
            </div>
            <div>
              <Label className="text-sm font-medium mb-1.5 block">Mobile Image <span className="text-muted-foreground font-normal">(optional)</span></Label>
              <div className="border-2 border-dashed border-border rounded-lg p-4 text-center">
                {form.mobile_image_url ? (
                  <div className="space-y-2">
                    <img src={form.mobile_image_url} alt={form.alt_text} className="w-full h-24 rounded object-cover" />
                    <Button size="sm" variant="outline" onClick={() => set('mobile_image_url', '')}>Remove</Button>
                  </div>
                ) : (
                  <label className="cursor-pointer flex flex-col items-center gap-1.5 py-2">
                    <Upload className="h-5 w-5 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">Upload mobile version (optional)</span>
                    <input type="file" accept="image/*" className="hidden" onChange={handleMobileUpload} />
                  </label>
                )}
              </div>
            </div>
            <FormField label="Alt Text">
              <Input value={form.alt_text} onChange={e => set('alt_text', e.target.value)} placeholder="Descriptive alt text" />
            </FormField>
          </div>
        </FormSection>

        <FormSection title="Link Target">
          <div className="space-y-4">
            <FormField label="Link Type">
              <Select value={form.link_type} onValueChange={v => set('link_type', v as any)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="category">Category</SelectItem>
                  <SelectItem value="subcategory">Subcategory</SelectItem>
                  <SelectItem value="product_type">Product Type</SelectItem>
                  <SelectItem value="product">Product</SelectItem>
                  <SelectItem value="custom_url">Custom URL</SelectItem>
                </SelectContent>
              </Select>
            </FormField>
            {(form.link_type === 'category' || form.link_type === 'subcategory' || form.link_type === 'product_type') && (
              <FormField label="Category">
                <Select value={form.category_id} onValueChange={v => { set('category_id', v); set('subcategory_id', ''); set('product_type_id', ''); }}>
                  <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                  <SelectContent>{DEFAULT_CATEGORIES.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent>
                </Select>
              </FormField>
            )}
            {(form.link_type === 'subcategory' || form.link_type === 'product_type') && (
              <FormField label="Subcategory">
                <Select value={form.subcategory_id} onValueChange={v => { set('subcategory_id', v); set('product_type_id', ''); }}>
                  <SelectTrigger><SelectValue placeholder="Select subcategory" /></SelectTrigger>
                  <SelectContent>{filteredSubs.map(s => <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}</SelectContent>
                </Select>
              </FormField>
            )}
            {form.link_type === 'product_type' && (
              <FormField label="Product Type">
                <Select value={form.product_type_id} onValueChange={v => set('product_type_id', v)}>
                  <SelectTrigger><SelectValue placeholder="Select product type" /></SelectTrigger>
                  <SelectContent>{filteredPTs.map(pt => <SelectItem key={pt.id} value={pt.id}>{pt.name}</SelectItem>)}</SelectContent>
                </Select>
              </FormField>
            )}
            {form.link_type === 'custom_url' && (
              <FormField label="Custom URL">
                <Input value={form.custom_url} onChange={e => set('custom_url', e.target.value)} placeholder="https://..." />
              </FormField>
            )}
          </div>
        </FormSection>
      </div>

      {/* Preview – 2 cols */}
      <div className="lg:col-span-2 space-y-4">
        <FormSection title="Live Preview" description="Storefront promotional banner simulation">
          <div className="space-y-3">
            <div className="flex gap-2 justify-end">
              <Button size="sm" variant={previewLang === 'en' ? 'default' : 'outline'} onClick={() => setPreviewLang('en')}>EN</Button>
              <Button size="sm" variant={previewLang === 'ar' ? 'default' : 'outline'} onClick={() => setPreviewLang('ar')}>AR</Button>
            </div>

            {/* Promo card preview */}
            <div
              className="relative overflow-hidden rounded-xl border border-border"
              style={{ aspectRatio: form.layout_type === 'large' ? '1200 / 512' : '580 / 512' }}
            >
              {form.desktop_image_url ? (
                <img src={form.desktop_image_url} alt={form.alt_text} className="absolute inset-0 w-full h-full object-cover" />
              ) : (
                <div className="absolute inset-0 bg-muted flex items-center justify-center">
                  <div className="text-center space-y-1">
                    <ImageIcon className="h-10 w-10 mx-auto text-muted-foreground/30" />
                    <p className="text-xs text-muted-foreground/50">
                      Recommended: 1200 × 512 px
                    </p>
                  </div>
                </div>
              )}
              {/* Overlay content */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent flex items-end p-5" dir={previewLang === 'ar' ? 'rtl' : 'ltr'}>
                <div className="space-y-1.5">
                  {pLabel && <span className="text-[10px] font-bold uppercase tracking-widest text-white/80">{pLabel}</span>}
                  <h3 className="text-lg font-bold text-white leading-tight">{pTitle || 'Banner Title'}</h3>
                  <button className="inline-flex items-center gap-1.5 rounded-md bg-white px-4 py-1.5 text-xs font-semibold text-gray-900 shadow-sm">
                    {pCta || 'Shop now'}
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                  </button>
                </div>
              </div>
            </div>

            <p className="text-xs text-muted-foreground text-center">
              {form.layout_type === 'large' ? 'Large banner (full width)' : 'Small banner (half width)'} · {form.layout_type === 'large' ? '1200 × 512 px' : '1200 × 512 px'} recommended
            </p>
          </div>
        </FormSection>

        <div className="flex gap-3 justify-end pt-2">
          <Button variant="outline" onClick={onCancel}>Cancel</Button>
          <Button onClick={() => onSave(form)}>
            {initial ? 'Update' : 'Create'}
          </Button>
        </div>
      </div>
    </div>
  );
}
