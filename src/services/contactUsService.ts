import { registerSearchProvider } from './searchService';

export interface ContactCard {
  id: string;
  icon: 'MapPin' | 'Phone' | 'Mail' | 'MessageCircle' | 'Clock';
  label_en: string;
  label_ar: string;
  value_en: string;
  value_ar: string;
  sort_order: number;
}

export interface ContactUsPageData {
  hero_heading_en: string;
  hero_heading_ar: string;
  hero_subheading_en: string;
  hero_subheading_ar: string;
  hero_bg_color: string;
  contact_cards: ContactCard[];
  show_map: boolean;
  map_height: number;
  map_embed_url: string;
  meta_title_en: string;
  meta_title_ar: string;
  meta_description_en: string;
  meta_description_ar: string;
  status: 'published' | 'draft';
  updated_at: string;
}

const DEFAULT_DATA: ContactUsPageData = {
  hero_heading_en: 'Contact Us',
  hero_heading_ar: 'اتصل بنا',
  hero_subheading_en: "We're here to help. Reach out to us anytime.",
  hero_subheading_ar: 'نحن هنا للمساعدة. تواصل معنا في أي وقت.',
  hero_bg_color: '#0f172a',
  contact_cards: [
    { id: crypto.randomUUID(), icon: 'MapPin', label_en: 'Address', label_ar: 'العنوان', value_en: 'Shuwaikh Port, Free Trade Zone, Kuwait City, Kuwait', value_ar: 'ميناء الشويخ، المنطقة الحرة، مدينة الكويت، الكويت', sort_order: 1 },
    { id: crypto.randomUUID(), icon: 'Phone', label_en: 'Phone', label_ar: 'الهاتف', value_en: '+965 50404099', value_ar: '\u200E+965 50404099', sort_order: 2 },
    { id: crypto.randomUUID(), icon: 'Mail', label_en: 'Email', label_ar: 'البريد الإلكتروني', value_en: 'mayaralmiya@gmail.com', value_ar: 'mayaralmiya@gmail.com', sort_order: 3 },
    { id: crypto.randomUUID(), icon: 'MessageCircle', label_en: 'WhatsApp', label_ar: 'واتساب', value_en: '+965 50404099', value_ar: '\u200E+965 50404099', sort_order: 4 },
    { id: crypto.randomUUID(), icon: 'Clock', label_en: 'Working Hours', label_ar: 'ساعات العمل', value_en: '9:00 AM to 5:00 PM', value_ar: '9:00 صباحاً حتى 5:00 مساءً', sort_order: 5 },
  ],
  show_map: true,
  map_height: 400,
  map_embed_url: 'https://maps.google.com/maps?q=Shuwaikh+Port+Free+Trade+Zone+Kuwait&output=embed',
  meta_title_en: 'Contact Us – Mayar',
  meta_title_ar: 'اتصل بنا – مايار',
  meta_description_en: 'Get in touch with Mayar. Find our address, phone, email, WhatsApp, and working hours.',
  meta_description_ar: 'تواصل مع مايار. اعثر على عنواننا وهاتفنا وبريدنا الإلكتروني وواتساب وساعات العمل.',
  status: 'draft',
  updated_at: new Date().toISOString(),
};

let data: ContactUsPageData = { ...DEFAULT_DATA };

export const contactUsService = {
  async getData(): Promise<ContactUsPageData> {
    return { ...data, contact_cards: data.contact_cards.map((c) => ({ ...c })) };
  },
  async saveData(incoming: ContactUsPageData): Promise<ContactUsPageData> {
    await new Promise((r) => setTimeout(r, 500));
    data = { ...incoming, updated_at: new Date().toISOString(), contact_cards: incoming.contact_cards.map((c) => ({ ...c })) };
    return { ...data, contact_cards: data.contact_cards.map((c) => ({ ...c })) };
  },
};

registerSearchProvider('contact-us', (q) => {
  const lower = q.toLowerCase();
  if ('contact us'.includes(lower) || 'contact mayar'.includes(lower)) {
    return [{ id: 'contact-us-page', title: 'Contact Us', subtitle: 'Manage Contact Us page', category: 'Pages', path: '/pages/contact-us' }];
  }
  return [];
});
