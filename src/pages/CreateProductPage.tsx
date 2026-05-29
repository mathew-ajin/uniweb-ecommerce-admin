import React, { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import HierarchyStepper from '@/components/product/HierarchyStepper';
import ProductForm from '@/components/product/ProductForm';
import ProductPreview from '@/components/product/ProductPreview';
import { useHierarchy } from '@/hooks/useHierarchy';
import { useProductForm } from '@/hooks/useProductForm';
import { productService } from '@/services';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

export default function CreateProductPage() {
  const navigate = useNavigate();
  const hierarchy = useHierarchy();
  const productForm = useProductForm();
  const [showPreview, setShowPreview] = useState(false);
  const [formStep, setFormStep] = useState(0);

  const handleSave = async (status: string) => {
    productForm.updateBasic('status', status);
    productForm.updateBasic('category_id', hierarchy.selectedCategory?.id || '');
    productForm.updateBasic('subcategory_id', hierarchy.selectedSubcategory?.id || '');
    productForm.updateBasic('product_type_id', hierarchy.selectedProductType?.id || '');

    // Small delay so state updates
    await new Promise(r => setTimeout(r, 50));

    const form: typeof productForm.form = {
      ...productForm.form,
      basic: {
        ...productForm.form.basic,
        status: status as any,
        category_id: hierarchy.selectedCategory?.id || '',
        subcategory_id: hierarchy.selectedSubcategory?.id || '',
        product_type_id: hierarchy.selectedProductType?.id || '',
      },
    };

    const product = await productService.createProduct(form);
    toast.success(status === 'active' ? 'Product published successfully' : 'Draft saved successfully');
    navigate(`/products/${product.id}/edit`);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">Create Product</h1>
          <p className="text-sm text-muted-foreground mt-1">Follow the steps to create a new product</p>
        </div>

        <HierarchyStepper
          categories={hierarchy.categories}
          subcategories={hierarchy.subcategories}
          productTypes={hierarchy.productTypes}
          selectedCategory={hierarchy.selectedCategory}
          selectedSubcategory={hierarchy.selectedSubcategory}
          selectedProductType={hierarchy.selectedProductType}
          onSelectCategory={hierarchy.selectCategory}
          onSelectSubcategory={hierarchy.selectSubcategory}
          onSelectProductType={hierarchy.selectProductType}
          currentFormStep={formStep}
          onReset={() => {
            hierarchy.resetHierarchy();
            productForm.resetForm();
            setShowPreview(false);
            setFormStep(0);
          }}
        />

        {hierarchy.isComplete && !showPreview && (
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
            categoryName={hierarchy.selectedCategory?.name || ''}
            subcategoryName={hierarchy.selectedSubcategory?.name || ''}
            productTypeName={hierarchy.selectedProductType?.name || ''}
          />
        )}

        {hierarchy.isComplete && showPreview && (
          <ProductPreview
            form={productForm.form}
            categoryName={hierarchy.selectedCategory?.name || ''}
            subcategoryName={hierarchy.selectedSubcategory?.name || ''}
            productTypeName={hierarchy.selectedProductType?.name || ''}
            onClose={() => setShowPreview(false)}
          />
        )}
      </div>
    </AdminLayout>
  );
}
