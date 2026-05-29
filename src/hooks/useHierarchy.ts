import { useState, useEffect, useCallback } from 'react';
import type { Category, Subcategory, ProductType } from '@/types';
import { categoryService, subcategoryService, productTypeService } from '@/services';

export function useHierarchy() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [subcategories, setSubcategories] = useState<Subcategory[]>([]);
  const [productTypes, setProductTypes] = useState<ProductType[]>([]);

  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<Subcategory | null>(null);
  const [selectedProductType, setSelectedProductType] = useState<ProductType | null>(null);

  useEffect(() => {
    categoryService.getCategories().then(setCategories);
  }, []);

  const selectCategory = useCallback(async (cat: Category) => {
    setSelectedCategory(cat);
    setSelectedSubcategory(null);
    setSelectedProductType(null);
    const subs = await subcategoryService.getSubcategories(cat.id);
    setSubcategories(subs);
    setProductTypes([]);
  }, []);

  const selectSubcategory = useCallback(async (sub: Subcategory) => {
    setSelectedSubcategory(sub);
    setSelectedProductType(null);
    const types = await productTypeService.getProductTypes(sub.id);
    setProductTypes(types);
  }, []);

  const selectProductType = useCallback((pt: ProductType) => {
    setSelectedProductType(pt);
  }, []);

  const resetHierarchy = useCallback(() => {
    setSelectedCategory(null);
    setSelectedSubcategory(null);
    setSelectedProductType(null);
    setSubcategories([]);
    setProductTypes([]);
  }, []);

  const isComplete = !!(selectedCategory && selectedSubcategory && selectedProductType);

  return {
    categories,
    subcategories,
    productTypes,
    selectedCategory,
    selectedSubcategory,
    selectedProductType,
    selectCategory,
    selectSubcategory,
    selectProductType,
    resetHierarchy,
    isComplete,
  };
}
