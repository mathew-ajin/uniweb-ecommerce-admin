// Feature settings and checkout country/address configuration service

export interface FeatureSettings {
  enableEnglish: boolean;
  enableArabic: boolean;
  enableKwd: boolean;
  enableInr: boolean;
  enableWishlist: boolean;
  enableReviews: boolean;
  enableOrderTracking: boolean;
  enableNewsletter: boolean;
  enableMyAccount: boolean;
  enableGuestCheckout: boolean;
  updatedAt: string;
}

export interface CheckoutCountry {
  id: string;
  countryName: string;
  countryCode: string;
  isEnabled: boolean;
  isDefault: boolean;
  sortOrder: number;
}

export interface CheckoutAddressField {
  id: string;
  countryId: string;
  fieldKey: string;
  fieldLabel: string;
  isVisible: boolean;
  isRequired: boolean;
  sortOrder: number;
}

const DEFAULT_SETTINGS: FeatureSettings = {
  enableEnglish: true,
  enableArabic: true,
  enableKwd: true,
  enableInr: true,
  enableWishlist: true,
  enableReviews: true,
  enableOrderTracking: false,
  enableNewsletter: false,
  enableMyAccount: true,
  enableGuestCheckout: true,
  updatedAt: new Date().toISOString(),
};

const KUWAIT_FIELDS: Omit<CheckoutAddressField, 'id' | 'countryId'>[] = [
  { fieldKey: 'first_name', fieldLabel: 'First Name', isVisible: true, isRequired: true, sortOrder: 1 },
  { fieldKey: 'last_name', fieldLabel: 'Last Name', isVisible: true, isRequired: true, sortOrder: 2 },
  { fieldKey: 'email', fieldLabel: 'Email', isVisible: true, isRequired: true, sortOrder: 3 },
  { fieldKey: 'phone', fieldLabel: 'Phone', isVisible: true, isRequired: true, sortOrder: 4 },
  { fieldKey: 'area', fieldLabel: 'Area', isVisible: true, isRequired: true, sortOrder: 5 },
  { fieldKey: 'block', fieldLabel: 'Block', isVisible: true, isRequired: true, sortOrder: 6 },
  { fieldKey: 'street', fieldLabel: 'Street', isVisible: true, isRequired: true, sortOrder: 7 },
  { fieldKey: 'building', fieldLabel: 'Building / House No', isVisible: true, isRequired: true, sortOrder: 8 },
  { fieldKey: 'floor', fieldLabel: 'Floor', isVisible: true, isRequired: false, sortOrder: 9 },
  { fieldKey: 'flat', fieldLabel: 'Flat / Apartment / Office', isVisible: true, isRequired: false, sortOrder: 10 },
  { fieldKey: 'notes', fieldLabel: 'Additional Notes', isVisible: true, isRequired: false, sortOrder: 11 },
];

const INDIA_FIELDS: Omit<CheckoutAddressField, 'id' | 'countryId'>[] = [
  { fieldKey: 'first_name', fieldLabel: 'First Name', isVisible: true, isRequired: true, sortOrder: 1 },
  { fieldKey: 'last_name', fieldLabel: 'Last Name', isVisible: true, isRequired: true, sortOrder: 2 },
  { fieldKey: 'email', fieldLabel: 'Email', isVisible: true, isRequired: true, sortOrder: 3 },
  { fieldKey: 'phone', fieldLabel: 'Phone', isVisible: true, isRequired: true, sortOrder: 4 },
  { fieldKey: 'state', fieldLabel: 'State', isVisible: true, isRequired: true, sortOrder: 5 },
  { fieldKey: 'city', fieldLabel: 'City', isVisible: true, isRequired: true, sortOrder: 6 },
  { fieldKey: 'street_address', fieldLabel: 'Street / Address', isVisible: true, isRequired: true, sortOrder: 7 },
  { fieldKey: 'landmark', fieldLabel: 'Landmark', isVisible: true, isRequired: false, sortOrder: 8 },
  { fieldKey: 'pincode', fieldLabel: 'Pin Code', isVisible: true, isRequired: true, sortOrder: 9 },
  { fieldKey: 'notes', fieldLabel: 'Additional Notes', isVisible: true, isRequired: false, sortOrder: 10 },
];

let settings: FeatureSettings = { ...DEFAULT_SETTINGS };

let countries: CheckoutCountry[] = [
  { id: 'country-kw', countryName: 'Kuwait', countryCode: 'KW', isEnabled: true, isDefault: true, sortOrder: 1 },
  { id: 'country-in', countryName: 'India', countryCode: 'IN', isEnabled: true, isDefault: false, sortOrder: 2 },
];

let addressFields: CheckoutAddressField[] = [
  ...KUWAIT_FIELDS.map((f, i) => ({ ...f, id: `af-kw-${i}`, countryId: 'country-kw' })),
  ...INDIA_FIELDS.map((f, i) => ({ ...f, id: `af-in-${i}`, countryId: 'country-in' })),
];

export const settingsService = {
  async getSettings(): Promise<FeatureSettings> {
    return { ...settings };
  },
  async updateSettings(data: Partial<FeatureSettings>): Promise<FeatureSettings> {
    settings = { ...settings, ...data, updatedAt: new Date().toISOString() };
    return { ...settings };
  },

  async getCountries(): Promise<CheckoutCountry[]> {
    return [...countries].sort((a, b) => a.sortOrder - b.sortOrder);
  },
  async updateCountry(id: string, data: Partial<CheckoutCountry>): Promise<CheckoutCountry | undefined> {
    const idx = countries.findIndex(c => c.id === id);
    if (idx === -1) return undefined;
    if (data.isDefault) countries = countries.map(c => ({ ...c, isDefault: c.id === id }));
    countries[idx] = { ...countries[idx], ...data };
    return countries[idx];
  },
  async createCountry(data: Omit<CheckoutCountry, 'id'>): Promise<CheckoutCountry> {
    const c: CheckoutCountry = { ...data, id: crypto.randomUUID() };
    countries.push(c);
    return c;
  },

  async getAddressFields(countryId: string): Promise<CheckoutAddressField[]> {
    return addressFields.filter(f => f.countryId === countryId).sort((a, b) => a.sortOrder - b.sortOrder);
  },
  async updateAddressField(id: string, data: Partial<CheckoutAddressField>): Promise<CheckoutAddressField | undefined> {
    const idx = addressFields.findIndex(f => f.id === id);
    if (idx === -1) return undefined;
    addressFields[idx] = { ...addressFields[idx], ...data };
    return addressFields[idx];
  },
  async createAddressField(data: Omit<CheckoutAddressField, 'id'>): Promise<CheckoutAddressField> {
    const f: CheckoutAddressField = { ...data, id: crypto.randomUUID() };
    addressFields.push(f);
    return f;
  },
  async deleteAddressField(id: string): Promise<boolean> {
    const len = addressFields.length;
    addressFields = addressFields.filter(f => f.id !== id);
    return addressFields.length < len;
  },
};
