import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import FormSection from '@/components/forms/FormSection';
import FormField from '@/components/forms/FormField';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { settingsService, type FeatureSettings, type CheckoutCountry, type CheckoutAddressField } from '@/services/settingsService';
import { cn } from '@/lib/utils';
import { Save, Plus, Trash2, GripVertical } from 'lucide-react';
import logo from '@/assets/logo.png';

export default function SettingsPage() {
  const [settings, setSettings] = useState<FeatureSettings | null>(null);
  const [countries, setCountries] = useState<CheckoutCountry[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<string>('');
  const [addressFields, setAddressFields] = useState<CheckoutAddressField[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      const [s, c] = await Promise.all([settingsService.getSettings(), settingsService.getCountries()]);
      setSettings(s);
      setCountries(c);
      if (c.length > 0) {
        setSelectedCountry(c[0].id);
        setAddressFields(await settingsService.getAddressFields(c[0].id));
      }
    })();
  }, []);

  useEffect(() => {
    if (selectedCountry) {
      settingsService.getAddressFields(selectedCountry).then(setAddressFields);
    }
  }, [selectedCountry]);

  const updateToggle = async (key: keyof FeatureSettings, value: boolean) => {
    if (!settings) return;
    const updated = await settingsService.updateSettings({ [key]: value });
    setSettings(updated);
  };

  const saveCountry = async (id: string, data: Partial<CheckoutCountry>) => {
    await settingsService.updateCountry(id, data);
    setCountries(await settingsService.getCountries());
  };

  const toggleFieldVisibility = async (fieldId: string, visible: boolean) => {
    await settingsService.updateAddressField(fieldId, { isVisible: visible });
    setAddressFields(await settingsService.getAddressFields(selectedCountry));
  };

  const toggleFieldRequired = async (fieldId: string, required: boolean) => {
    await settingsService.updateAddressField(fieldId, { isRequired: required });
    setAddressFields(await settingsService.getAddressFields(selectedCountry));
  };

  if (!settings) return <AdminLayout><div className="p-8 text-center text-muted-foreground">Loading...</div></AdminLayout>;

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-4xl">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">Settings</h1>
          <p className="text-sm text-muted-foreground mt-1">CMS configuration, feature toggles, and checkout setup</p>
        </div>

        {/* Brand */}
        <FormSection title="Brand" description="Logo and identity">
          <div className="flex items-center gap-6 mb-4">
            <img src={logo} alt="Mayar Logo" className="h-12 object-contain" />
            <div>
              <p className="text-sm font-medium text-foreground">Mayar Shop</p>
              <p className="text-xs text-muted-foreground">Current brand logo</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Brand Name"><Input defaultValue="Mayar Shop" /></FormField>
            <FormField label="Tagline"><Input defaultValue="Premium E-commerce" /></FormField>
          </div>
        </FormSection>

        {/* Language Toggles */}
        <FormSection title="Language Settings" description="Enable or disable languages for storefront">
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border border-border p-4">
              <div>
                <p className="text-sm font-medium text-foreground">English</p>
                <p className="text-xs text-muted-foreground">Primary language for storefront content</p>
              </div>
              <Switch checked={settings.enableEnglish} onCheckedChange={v => updateToggle('enableEnglish', v)} />
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border p-4">
              <div>
                <p className="text-sm font-medium text-foreground">Arabic (العربية)</p>
                <p className="text-xs text-muted-foreground">RTL language support for storefront</p>
              </div>
              <Switch checked={settings.enableArabic} onCheckedChange={v => updateToggle('enableArabic', v)} />
            </div>
          </div>
        </FormSection>

        {/* Currency Toggles */}
        <FormSection title="Currency Settings" description="Enable or disable currencies for pricing">
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border border-border p-4">
              <div>
                <p className="text-sm font-medium text-foreground">KWD — Kuwaiti Dinar</p>
                <p className="text-xs text-muted-foreground">Primary currency for Kuwait market</p>
              </div>
              <Switch checked={settings.enableKwd} onCheckedChange={v => updateToggle('enableKwd', v)} />
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border p-4">
              <div>
                <p className="text-sm font-medium text-foreground">INR — Indian Rupee</p>
                <p className="text-xs text-muted-foreground">Secondary currency for India market</p>
              </div>
              <Switch checked={settings.enableInr} onCheckedChange={v => updateToggle('enableInr', v)} />
            </div>
          </div>
        </FormSection>

        {/* Feature Toggles */}
        <FormSection title="Feature Toggles" description="Enable or disable storefront features">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {([
              { key: 'enableWishlist' as const, label: 'Wishlist', desc: 'Allow customers to save items' },
              { key: 'enableReviews' as const, label: 'Reviews', desc: 'Product review system' },
              { key: 'enableOrderTracking' as const, label: 'Order Tracking', desc: 'Track delivery status' },
              { key: 'enableNewsletter' as const, label: 'Newsletter', desc: 'Email subscription' },
              { key: 'enableMyAccount' as const, label: 'My Account', desc: 'Customer account pages' },
              { key: 'enableGuestCheckout' as const, label: 'Guest Checkout', desc: 'Checkout without account' },
            ]).map(toggle => (
              <div key={toggle.key} className="flex items-center justify-between rounded-lg border border-border p-3">
                <div>
                  <p className="text-sm font-medium text-foreground">{toggle.label}</p>
                  <p className="text-[11px] text-muted-foreground">{toggle.desc}</p>
                </div>
                <Switch checked={settings[toggle.key]} onCheckedChange={v => updateToggle(toggle.key, v)} />
              </div>
            ))}
          </div>
        </FormSection>

        {/* Checkout Countries */}
        <FormSection title="Checkout Countries" description="Configure which countries are available at checkout">
          <div className="space-y-3">
            {countries.map(c => (
              <div key={c.id} className="flex items-center justify-between rounded-lg border border-border p-4">
                <div className="flex items-center gap-4">
                  <div>
                    <p className="text-sm font-medium text-foreground">{c.countryName}</p>
                    <p className="text-xs text-muted-foreground">Code: {c.countryCode}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Checkbox checked={c.isDefault} onCheckedChange={() => saveCountry(c.id, { isDefault: true })} />
                    Default
                  </label>
                  <Switch checked={c.isEnabled} onCheckedChange={v => saveCountry(c.id, { isEnabled: v })} />
                </div>
              </div>
            ))}
          </div>
        </FormSection>

        {/* Address Field Config */}
        <FormSection title="Checkout Address Fields" description="Configure address form fields per country">
          <div className="mb-4">
            <select value={selectedCountry} onChange={e => setSelectedCountry(e.target.value)}
              className="h-9 rounded-md border border-input bg-background px-3 text-sm">
              {countries.map(c => <option key={c.id} value={c.id}>{c.countryName}</option>)}
            </select>
          </div>

          <div className="rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="px-4 py-2.5 font-medium text-muted-foreground">Field</th>
                  <th className="px-4 py-2.5 font-medium text-muted-foreground">Label</th>
                  <th className="px-4 py-2.5 font-medium text-muted-foreground text-center">Visible</th>
                  <th className="px-4 py-2.5 font-medium text-muted-foreground text-center">Required</th>
                </tr>
              </thead>
              <tbody>
                {addressFields.map(f => (
                  <tr key={f.id} className="border-b border-border last:border-0">
                    <td className="px-4 py-2.5 text-muted-foreground font-mono text-xs">{f.fieldKey}</td>
                    <td className="px-4 py-2.5 font-medium">{f.fieldLabel}</td>
                    <td className="px-4 py-2.5 text-center">
                      <Checkbox checked={f.isVisible} onCheckedChange={(v) => toggleFieldVisibility(f.id, !!v)} />
                    </td>
                    <td className="px-4 py-2.5 text-center">
                      <Checkbox checked={f.isRequired} onCheckedChange={(v) => toggleFieldRequired(f.id, !!v)} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FormSection>

        {/* Default SEO */}
        <FormSection title="Default SEO" description="Fallback meta values">
          <div className="space-y-4">
            <FormField label="Default Meta Title"><Input defaultValue="Mayar Shop - Premium E-commerce" /></FormField>
            <FormField label="Default Meta Description">
              <Textarea defaultValue="Shop premium products at Mayar Shop. Fashion, beauty, accessories, and more." rows={2} />
            </FormField>
          </div>
        </FormSection>

        {/* Database */}
        <FormSection title="Database" description="Backend connection">
          <div className="rounded-md bg-warning/10 border border-warning/20 p-4">
            <p className="text-sm text-foreground font-medium">Not Connected</p>
            <p className="text-xs text-muted-foreground mt-1">Connect Supabase to enable persistent storage, authentication, and file uploads.</p>
          </div>
        </FormSection>
      </div>
    </AdminLayout>
  );
}
