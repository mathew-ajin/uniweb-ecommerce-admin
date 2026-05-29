import { useState, useCallback } from 'react';
import type { ProductFormState, ProductVariant, ProductImage, ProductReview, ProductColor, ProductSize, ProductSpecification } from '@/types';
import { INITIAL_PRODUCT_FORM } from '@/types';
import { generateSlug } from '@/utils/slug';

export function useProductForm(initial?: Partial<ProductFormState>) {
  const [form, setForm] = useState<ProductFormState>({
    ...INITIAL_PRODUCT_FORM,
    ...initial,
  });

  const updateBasic = useCallback((field: string, value: any) => {
    setForm(prev => {
      const updated = { ...prev, basic: { ...prev.basic, [field]: value } };
      if (field === 'name' && typeof value === 'string') {
        updated.basic.slug = generateSlug(value);
      }
      return updated;
    });
  }, []);

  // Colors
  const addColor = useCallback((color: ProductColor) => {
    setForm(prev => ({ ...prev, colors: [...prev.colors, color] }));
  }, []);

  const removeColor = useCallback((id: string) => {
    setForm(prev => ({ ...prev, colors: prev.colors.filter(c => c.id !== id) }));
  }, []);

  const updateColor = useCallback((id: string, updates: Partial<ProductColor>) => {
    setForm(prev => ({
      ...prev,
      colors: prev.colors.map(c => c.id === id ? { ...c, ...updates } : c),
    }));
  }, []);

  // Sizes
  const addSize = useCallback((size: ProductSize) => {
    setForm(prev => ({ ...prev, sizes: [...prev.sizes, size] }));
  }, []);

  const removeSize = useCallback((id: string) => {
    setForm(prev => ({ ...prev, sizes: prev.sizes.filter(s => s.id !== id) }));
  }, []);

  const updateSize = useCallback((id: string, label: string) => {
    setForm(prev => ({
      ...prev,
      sizes: prev.sizes.map(s => s.id === id ? { ...s, label } : s),
    }));
  }, []);

  // Specifications
  const addSpecification = useCallback((spec: ProductSpecification) => {
    setForm(prev => ({ ...prev, specifications: [...prev.specifications, spec] }));
  }, []);

  const removeSpecification = useCallback((id: string) => {
    setForm(prev => ({ ...prev, specifications: prev.specifications.filter(s => s.id !== id) }));
  }, []);

  const updateSpecification = useCallback((id: string, updates: Partial<ProductSpecification>) => {
    setForm(prev => ({
      ...prev,
      specifications: prev.specifications.map(s => s.id === id ? { ...s, ...updates } : s),
    }));
  }, []);

  // Care Instructions
  const setCareInstructions = useCallback((instructions: string[]) => {
    setForm(prev => ({ ...prev, careInstructions: instructions }));
  }, []);

  // Trust Badges
  const setTrustBadges = useCallback((badges: string[]) => {
    setForm(prev => ({ ...prev, trustBadges: badges }));
  }, []);

  // Variants
  const addVariant = useCallback((variant: ProductVariant) => {
    setForm(prev => ({ ...prev, variants: [...prev.variants, variant] }));
  }, []);

  const removeVariant = useCallback((id: string) => {
    setForm(prev => ({ ...prev, variants: prev.variants.filter(v => v.id !== id) }));
  }, []);

  const updateVariant = useCallback((id: string, updates: Partial<ProductVariant>) => {
    setForm(prev => ({
      ...prev,
      variants: prev.variants.map(v => v.id === id ? { ...v, ...updates } : v),
    }));
  }, []);

  // Images
  const addImage = useCallback((image: ProductImage) => {
    setForm(prev => ({ ...prev, images: [...prev.images, image] }));
  }, []);

  const removeImage = useCallback((id: string) => {
    setForm(prev => ({ ...prev, images: prev.images.filter(i => i.id !== id) }));
  }, []);

  const updateDetails = useCallback((field: string, value: string) => {
    setForm(prev => ({ ...prev, details: { ...prev.details, [field]: value } }));
  }, []);

  const updateSeo = useCallback((field: string, value: string) => {
    setForm(prev => ({ ...prev, seo: { ...prev.seo, [field]: value } }));
  }, []);

  const addReview = useCallback((review: ProductReview) => {
    setForm(prev => ({ ...prev, reviews: [...prev.reviews, review] }));
  }, []);

  const removeReview = useCallback((id: string) => {
    setForm(prev => ({ ...prev, reviews: prev.reviews.filter(r => r.id !== id) }));
  }, []);

  const resetForm = useCallback(() => {
    setForm({
      ...INITIAL_PRODUCT_FORM,
      specifications: [
        { id: crypto.randomUUID(), label: '', value: '' },
        { id: crypto.randomUUID(), label: '', value: '' },
      ],
      careInstructions: [''],
    });
  }, []);

  return {
    form,
    setForm,
    updateBasic,
    addColor,
    removeColor,
    updateColor,
    addSize,
    removeSize,
    updateSize,
    addSpecification,
    removeSpecification,
    updateSpecification,
    setCareInstructions,
    setTrustBadges,
    addVariant,
    removeVariant,
    updateVariant,
    addImage,
    removeImage,
    updateDetails,
    updateSeo,
    addReview,
    removeReview,
    resetForm,
  };
}
