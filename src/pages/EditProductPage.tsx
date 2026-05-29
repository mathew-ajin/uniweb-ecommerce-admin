import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AdminLayout from '@/components/layout/AdminLayout';
import ProductForm from '@/components/product/ProductForm';
import ProductPreview from '@/components/product/ProductPreview';
import { useProductForm } from '@/hooks/useProductForm';
import { productService, categoryService, subcategoryService, productTypeService } from '@/services';
import { toast } from 'sonner';

export default function EditProductPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const productForm = useProductForm();
  const [showPreview, setShowPreview] = useState(false);
  const [loading, setLoading] = useState(true);
  const [categoryName, setCategoryName] = useState('');
  const [subcategoryName, setSubcategoryName] = useState('');
  const [productTypeName, setProductTypeName] = useState('');

  useEffect(() => {
    const load = async () => {
      if (!id) return;
      const formState = await productService.getProductFormState(id);
      if (!formState) {
        toast.error('Product not found');
        navigate('/products');
        return;
      }
      productForm.setForm(formState);

      const cat = await categoryService.getCategoryById(formState.basic.category_id || '');
      const sub = await subcategoryService.getSubcategoryById(formState.basic.subcategory_id || '');
      const pt = await productTypeService.getProductTypeById(formState.basic.product_type_id || '');
      setCategoryName(cat?.name || '');
      setSubcategoryName(sub?.name || '');
      setProductTypeName(pt?.name || '');
      setLoading(false);
    };
    load();
  }, [id]);

  const handleSave = async (status: string) => {
    if (!id) return;
    productForm.updateBasic('status', status);
    // Small delay so state updates
    await new Promise(r => setTimeout(r, 50));
    const form: typeof productForm.form = { ...productForm.form, basic: { ...productForm.form.basic, status: status as any } };
    await productService.updateProduct(id, form);
    toast.success(status === 'active' ? 'Product published successfully' : 'Draft saved successfully');
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <p className="text-muted-foreground">Loading product...</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">Edit Product</h1>
          <p className="text-sm text-muted-foreground mt-1">Update product details and variants</p>
        </div>

        {!showPreview ? (
          <ProductForm
            form={productForm.form}
            updateBasic={productForm.updateBasic}
            addSpecification={productForm.addSpecification}
            removeSpecification={productForm.removeSpecification}
            updateSpecification={productForm.updateSpecification}
            setCareInstructions={productForm.setCareInstructions}
            setTrustBadges={productForm.setTrustBadges}
            addVariant={productForm.addVariant}
            removeVariant={productForm.removeVariant}
            updateVariant={productForm.updateVariant}
            updateDetails={productForm.updateDetails}
            updateSeo={productForm.updateSeo}
            addReview={productForm.addReview}
            removeReview={productForm.removeReview}
            onSaveDraft={() => handleSave('draft')}
            onPublish={() => handleSave('active')}
            onPreview={() => setShowPreview(true)}
            categoryName={categoryName}
            subcategoryName={subcategoryName}
            productTypeName={productTypeName}
          />
        ) : (
          <ProductPreview
            form={productForm.form}
            categoryName={categoryName}
            subcategoryName={subcategoryName}
            productTypeName={productTypeName}
            onClose={() => setShowPreview(false)}
          />
        )}
      </div>
    </AdminLayout>
  );
}
