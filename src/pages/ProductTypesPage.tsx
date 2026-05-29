import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { categoryService, subcategoryService, productTypeService } from '@/services';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Plus, Pencil, Ban } from 'lucide-react';
import { toast } from 'sonner';
import { generateSlug } from '@/utils/slug';
import type { Category, Subcategory, ProductType } from '@/types';

const emptyForm = { subcategory_id: '', name: '', slug: '', status: 'active' as 'active' | 'inactive', description: '', attribute_template: '' };

export default function ProductTypesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [subcategories, setSubcategories] = useState<Subcategory[]>([]);
  const [productTypes, setProductTypes] = useState<ProductType[]>([]);
  const [catFilter, setCatFilter] = useState('all');
  const [subFilter, setSubFilter] = useState('all');
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [formCatId, setFormCatId] = useState('');

  const load = async () => {
    setCategories(await categoryService.getCategories());
    setSubcategories(await subcategoryService.getSubcategories());
    setProductTypes(await productTypeService.getProductTypes());
  };
  useEffect(() => { load(); }, []);

  const filteredSubs = catFilter === 'all' ? subcategories : subcategories.filter(s => s.category_id === catFilter);
  const filtered = productTypes.filter(pt => {
    if (subFilter !== 'all') return pt.subcategory_id === subFilter;
    if (catFilter !== 'all') return filteredSubs.some(s => s.id === pt.subcategory_id);
    return true;
  });

  const getSubName = (id: string) => subcategories.find(s => s.id === id)?.name || '';
  const getCatForSub = (subId: string) => {
    const sub = subcategories.find(s => s.id === subId);
    return sub ? categories.find(c => c.id === sub.category_id)?.name || '' : '';
  };

  const openAdd = () => { setEditId(null); setForm(emptyForm); setFormCatId(''); setOpen(true); };
  const openEdit = (pt: ProductType) => {
    setEditId(pt.id);
    const sub = subcategories.find(s => s.id === pt.subcategory_id);
    setFormCatId(sub?.category_id || '');
    setForm({ subcategory_id: pt.subcategory_id, name: pt.name, slug: pt.slug, status: pt.status, description: pt.description || '', attribute_template: pt.attribute_template || '' });
    setOpen(true);
  };

  const handleSave = async () => {
    if (!form.name.trim() || !form.subcategory_id) { toast.error('Name and subcategory are required'); return; }
    const slug = form.slug || generateSlug(form.name);
    if (editId) {
      await productTypeService.updateProductType(editId, { ...form, slug });
      toast.success('Product type updated');
    } else {
      await productTypeService.createProductType({ ...form, slug });
      toast.success('Product type created');
    }
    setOpen(false);
    load();
  };

  const handleDeactivate = async (id: string) => {
    await productTypeService.deleteProductType(id);
    toast.success('Product type deactivated');
    load();
  };

  const formSubs = formCatId ? subcategories.filter(s => s.category_id === formCatId) : subcategories;

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">Product Types</h1>
            <p className="text-sm text-muted-foreground mt-1">Manage product types under each subcategory</p>
          </div>
          <div className="flex items-center gap-3">
            <Select value={catFilter} onValueChange={v => { setCatFilter(v); setSubFilter('all'); }}>
              <SelectTrigger className="w-44"><SelectValue placeholder="Category" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={subFilter} onValueChange={setSubFilter}>
              <SelectTrigger className="w-44"><SelectValue placeholder="Subcategory" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Subcategories</SelectItem>
                {filteredSubs.map(s => <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}
              </SelectContent>
            </Select>
            <Button size="sm" onClick={openAdd}><Plus className="h-4 w-4 mr-1" /> Add Product Type</Button>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card shadow-sm overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Subcategory</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Slug</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map(pt => (
                <tr key={pt.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-foreground">{pt.name}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{getCatForSub(pt.subcategory_id)}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{getSubName(pt.subcategory_id)}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground font-mono">{pt.slug}</td>
                  <td className="px-6 py-4">
                    <Badge variant={pt.status === 'active' ? 'default' : 'secondary'} className="capitalize text-xs">{pt.status}</Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(pt)}>
                        <Pencil className="h-3.5 w-3.5" />
                      </Button>
                      {pt.status === 'active' && (
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => handleDeactivate(pt.id)}>
                          <Ban className="h-3.5 w-3.5" />
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={6} className="px-6 py-12 text-center text-sm text-muted-foreground">No product types found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{editId ? 'Edit Product Type' : 'Add Product Type'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label>Category</Label>
              <Select value={formCatId} onValueChange={v => { setFormCatId(v); setForm(f => ({ ...f, subcategory_id: '' })); }}>
                <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                <SelectContent>
                  {categories.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Subcategory</Label>
              <Select value={form.subcategory_id} onValueChange={v => setForm(f => ({ ...f, subcategory_id: v }))}>
                <SelectTrigger><SelectValue placeholder="Select subcategory" /></SelectTrigger>
                <SelectContent>
                  {formSubs.map(s => <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Product Type Name</Label>
              <Input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value, slug: generateSlug(e.target.value) }))} placeholder="e.g. T-Shirt" />
            </div>
            <div className="space-y-1.5">
              <Label>Slug</Label>
              <Input value={form.slug} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))} />
            </div>
            <div className="space-y-1.5">
              <Label>Status</Label>
              <Select value={form.status} onValueChange={v => setForm(f => ({ ...f, status: v as 'active' | 'inactive' }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Description <span className="text-muted-foreground">(optional)</span></Label>
              <Input value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
            </div>
            <div className="space-y-1.5">
              <Label>Attribute Template <span className="text-muted-foreground">(optional)</span></Label>
              <Input value={form.attribute_template} onChange={e => setForm(f => ({ ...f, attribute_template: e.target.value }))} placeholder="e.g. clothing, fragrance" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>{editId ? 'Update' : 'Save'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
