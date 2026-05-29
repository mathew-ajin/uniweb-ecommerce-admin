import { registerSearchProvider } from './searchService';

export interface ShippingSection {
  id: string;
  title_en: string;
  title_ar: string;
  content_en: string;
  content_ar: string;
  sort_order: number;
}

export interface ShippingPageData {
  hero_heading_en: string;
  hero_heading_ar: string;
  hero_bg_color: string;
  introduction_en: string;
  introduction_ar: string;
  sections: ShippingSection[];
  meta_title_en: string;
  meta_title_ar: string;
  meta_description_en: string;
  meta_description_ar: string;
  status: 'published' | 'draft';
  updated_at: string;
}

const DEFAULT_DATA: ShippingPageData = {
  hero_heading_en: 'Shipping Information',
  hero_heading_ar: 'معلومات الشحن',
  hero_bg_color: '#0f172a',
  introduction_en: 'Mayar International provides comprehensive shipping and logistics solutions across Kuwait and internationally. We are committed to delivering your orders safely and on time.',
  introduction_ar: 'تقدم مايار الدولية حلول شحن ولوجستيات شاملة في جميع أنحاء الكويت وعلى الصعيد الدولي. نحن ملتزمون بتوصيل طلباتك بأمان وفي الوقت المحدد.',
  sections: [
    { id: crypto.randomUUID(), title_en: 'Domestic Delivery Across Kuwait', title_ar: 'التوصيل المحلي في جميع أنحاء الكويت', content_en: 'We offer fast and reliable delivery to all areas within Kuwait. Standard delivery takes 1–3 business days, while express delivery is available for same-day or next-day service in most areas.', content_ar: 'نقدم خدمة توصيل سريعة وموثوقة لجميع مناطق الكويت. يستغرق التوصيل القياسي من 1 إلى 3 أيام عمل، بينما تتوفر خدمة التوصيل السريع في نفس اليوم أو اليوم التالي في معظم المناطق.', sort_order: 1 },
    { id: crypto.randomUUID(), title_en: 'International Shipping', title_ar: 'الشحن الدولي', content_en: 'We ship to destinations worldwide through our global network of logistics partners. International delivery times vary by destination, typically 5–15 business days. Tracking is available for all international shipments.', content_ar: 'نشحن إلى وجهات حول العالم من خلال شبكتنا العالمية من شركاء الخدمات اللوجستية. تتفاوت أوقات التسليم الدولي حسب الوجهة، وتتراوح عادةً بين 5 و15 يوم عمل. يتوفر التتبع لجميع الشحنات الدولية.', sort_order: 2 },
    { id: crypto.randomUUID(), title_en: 'Estimated Delivery Times', title_ar: 'أوقات التسليم المتوقعة', content_en: 'Kuwait (Standard): 1–3 business days • Kuwait (Express): Same day / next day • GCC Countries: 3–7 business days • International: 5–15 business days. Delivery times may vary during peak seasons and holidays.', content_ar: 'الكويت (قياسي): 1–3 أيام عمل • الكويت (سريع): نفس اليوم / اليوم التالي • دول مجلس التعاون الخليجي: 3–7 أيام عمل • دولي: 5–15 يوم عمل. قد تتفاوت أوقات التسليم خلال مواسم الذروة والإجازات.', sort_order: 3 },
    { id: crypto.randomUUID(), title_en: 'Tracking Updates', title_ar: 'تحديثات التتبع', content_en: 'All orders come with real-time tracking. You will receive SMS and email updates at each stage of delivery — from order confirmation to dispatch, out for delivery, and final delivery.', content_ar: 'تأتي جميع الطلبات مع تتبع في الوقت الفعلي. ستتلقى تحديثات عبر الرسائل القصيرة والبريد الإلكتروني في كل مرحلة من مراحل التسليم — من تأكيد الطلب إلى الإرسال والخروج للتسليم والتسليم النهائي.', sort_order: 4 },
    { id: crypto.randomUUID(), title_en: 'Customs & Documentation', title_ar: 'الجمارك والوثائق', content_en: 'For international orders, customs duties and taxes may apply depending on the destination country. Mayar International assists with all necessary documentation to ensure smooth customs clearance.', content_ar: 'بالنسبة للطلبات الدولية، قد تُطبَّق رسوم جمركية وضرائب حسب بلد الوجهة. تساعد مايار الدولية في توفير جميع المستندات اللازمة لضمان التخليص الجمركي السلس.', sort_order: 5 },
    { id: crypto.randomUUID(), title_en: 'Warehousing & Storage', title_ar: 'التخزين والمستودعات', content_en: 'We offer secure warehousing and storage solutions for businesses that need temporary or long-term storage of goods before distribution.', content_ar: 'نقدم حلول تخزين آمنة للشركات التي تحتاج إلى تخزين مؤقت أو طويل الأمد للبضائع قبل التوزيع.', sort_order: 6 },
    { id: crypto.randomUUID(), title_en: 'Freight Forwarding', title_ar: 'شحن البضائع', content_en: 'Our freight forwarding services cover air, sea, and land shipments. We coordinate the entire logistics chain from pickup to final delivery, handling all customs, documentation, and compliance requirements.', content_ar: 'تغطي خدمات شحن البضائع لدينا الشحنات الجوية والبحرية والبرية. نقوم بتنسيق سلسلة الخدمات اللوجستية بالكامل من الاستلام حتى التسليم النهائي، مع التعامل مع جميع متطلبات الجمارك والوثائق والامتثال.', sort_order: 7 },
  ],
  meta_title_en: 'Shipping Information – Mayar',
  meta_title_ar: 'معلومات الشحن – مايار',
  meta_description_en: "Learn about Mayar International's shipping options, delivery times, tracking, customs, warehousing, and freight forwarding services.",
  meta_description_ar: 'تعرف على خيارات الشحن وأوقات التسليم والتتبع والجمارك والتخزين وخدمات شحن البضائع لدى مايار الدولية.',
  status: 'draft',
  updated_at: new Date().toISOString(),
};

let data: ShippingPageData = { ...DEFAULT_DATA, sections: DEFAULT_DATA.sections.map((s) => ({ ...s })) };

export const shippingService = {
  async getData(): Promise<ShippingPageData> {
    return { ...data, sections: data.sections.map((s) => ({ ...s })) };
  },
  async saveData(incoming: ShippingPageData): Promise<ShippingPageData> {
    await new Promise((r) => setTimeout(r, 500));
    data = { ...incoming, updated_at: new Date().toISOString(), sections: incoming.sections.map((s) => ({ ...s })) };
    return { ...data, sections: data.sections.map((s) => ({ ...s })) };
  },
};

registerSearchProvider('shipping', (q) => {
  const lower = q.toLowerCase();
  if ('shipping information'.includes(lower) || 'shipping'.includes(lower) || 'delivery'.includes(lower)) {
    return [{ id: 'shipping-page', title: 'Shipping Information', subtitle: 'Manage Shipping Information page', category: 'Pages', path: '/pages/shipping-information' }];
  }
  return [];
});
