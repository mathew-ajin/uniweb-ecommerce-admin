import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { categoryService, subcategoryService, productTypeService, productService } from '@/services';
import ProductPreview from '@/components/product/ProductPreview';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Pencil, Eye, Copy, Archive, Package, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import type { Category, Subcategory, ProductType, Product, ProductFormState } from '@/types';
import { toast } from 'sonner';

export default function ProductsPage() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category[]>([]);
  const [subcategories, setSubcategories] = useState<Subcategory[]>([]);
  const [productTypes, setProductTypes] = useState<ProductType[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [subFilter, setSubFilter] = useState('all');
  const [ptFilter, setPtFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // Preview state
  const [previewForm, setPreviewForm] = useState<ProductFormState | null>(null);
  const [previewMeta, setPreviewMeta] = useState({ catName: '', subName: '', ptName: '' });

  const load = async () => {
    setCategories(await categoryService.getCategories());
    setSubcategories(await subcategoryService.getSubcategories());
    setProductTypes(await productTypeService.getProductTypes());
    setProducts(await productService.getProducts());
  };
  useEffect(() => { load(); }, []);

  const filteredSubs = catFilter === 'all' ? subcategories : subcategories.filter(s => s.category_id === catFilter);
  const filteredPts = subFilter === 'all' ? productTypes : productTypes.filter(p => p.subcategory_id === subFilter);

  const filtered = products.filter(p => {
    if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (catFilter !== 'all' && p.category_id !== catFilter) return false;
    if (subFilter !== 'all' && p.subcategory_id !== subFilter) return false;
    if (ptFilter !== 'all' && p.product_type_id !== ptFilter) return false;
    if (statusFilter !== 'all' && p.status !== statusFilter) return false;
    return true;
  });

  const getCatName = (id: string) => categories.find(c => c.id === id)?.name || '';
  const getSubName = (id: string) => subcategories.find(s => s.id === id)?.name || '';
  const getPtName = (id: string) => productTypes.find(p => p.id === id)?.name || '';

  const statusColor = (s: string) => s === 'active' ? 'default' : s === 'draft' ? 'secondary' : 'outline';

  const handlePreview = async (p: Product) => {
    const formState = await productService.getProductFormState(p.id);
    if (!formState) {
      toast.error('No saved data found for this product');
      return;
    }
    setPreviewForm(formState);
    setPreviewMeta({
      catName: getCatName(p.category_id),
      subName: getSubName(p.subcategory_id),
      ptName: getPtName(p.product_type_id),
    });
  };

  const handleDuplicate = async (p: Product) => {
    await productService.duplicateProduct(p.id);
    toast.success('Product duplicated');
    load();
  };

  // If preview is open, show it
  if (previewForm) {
    return (
      <AdminLayout>
        <ProductPreview
          form={previewForm}
          categoryName={previewMeta.catName}
          subcategoryName={previewMeta.subName}
          productTypeName={previewMeta.ptName}
          onClose={() => setPreviewForm(null)}
        />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">All Products</h1>
            <p className="text-sm text-muted-foreground mt-1">Manage your product catalog</p>
          </div>
          <Link to="/products/new">
            <Button size="sm"><Plus className="h-4 w-4 mr-1" /> Add Product</Button>
          </Link>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <Input placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} className="w-56" />
          <Select value={catFilter} onValueChange={v => { setCatFilter(v); setSubFilter('all'); setPtFilter('all'); }}>
            <SelectTrigger className="w-40"><SelectValue placeholder="Category" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={subFilter} onValueChange={v => { setSubFilter(v); setPtFilter('all'); }}>
            <SelectTrigger className="w-44"><SelectValue placeholder="Subcategory" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Subcategories</SelectItem>
              {filteredSubs.map(s => <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={ptFilter} onValueChange={setPtFilter}>
            <SelectTrigger className="w-44"><SelectValue placeholder="Product Type" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              {filteredPts.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-36"><SelectValue placeholder="Status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="archived">Archived</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Table */}
        {filtered.length === 0 ? (
          <div className="rounded-lg border border-border bg-card p-12 shadow-sm text-center">
            <div className="mx-auto w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-4">
              <Package className="h-5 w-5 text-muted-foreground" />
            </div>
            <h3 className="font-display text-base font-semibold text-foreground mb-1">No products found</h3>
            <p className="text-sm text-muted-foreground mb-4">
              {products.length === 0 ? 'Create your first product to get started' : 'Try adjusting your filters'}
            </p>
            {products.length === 0 && (
              <Link to="/products/new"><Button size="sm"><Plus className="h-4 w-4 mr-1" /> Create Product</Button></Link>
            )}
          </div>
        ) : (
          <div className="rounded-lg border border-border bg-card shadow-sm overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Image</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Product Name</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Category</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Brand</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Price</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Stock</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map(p => (
                  <tr key={p.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3">
                      {p.primary_image ? (
                        <div className="h-10 w-10 rounded bg-muted overflow-hidden">
                          <img src={p.primary_image} alt={p.name} className="h-full w-full object-cover" />
                        </div>
                      ) : (
                        <div className="h-10 w-10 rounded bg-muted flex items-center justify-center">
                          <Package className="h-4 w-4 text-muted-foreground" />
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm font-medium text-foreground">{p.name}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{getCatName(p.category_id)}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{p.brand}</td>
                    <td className="px-4 py-3 text-sm text-foreground font-medium">{p.base_price_kwd} KWD</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{p.stock_quantity}</td>
                    <td className="px-4 py-3">
                      <Badge variant={statusColor(p.status) as any} className="capitalize text-xs">{p.status}</Badge>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => navigate(`/products/${p.id}/edit`)} title="Edit">
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handlePreview(p)} title="Preview">
                          <Eye className="h-3.5 w-3.5" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleDuplicate(p)} title="Duplicate">
                          <Copy className="h-3.5 w-3.5" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={async () => { await productService.deleteProduct(p.id); load(); }} title="Archive">
                          <Archive className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
