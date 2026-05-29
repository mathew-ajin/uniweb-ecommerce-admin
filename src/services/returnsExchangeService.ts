import { registerSearchProvider } from './searchService';

export interface ReturnsSection {
  id: string;
  title_en: string;
  title_ar: string;
  content_en: string;
  content_ar: string;
  sort_order: number;
}

export interface ReturnsExchangePageData {
  hero_heading_en: string;
  hero_heading_ar: string;
  hero_bg_color: string;
  introduction_en: string;
  introduction_ar: string;
  sections: ReturnsSection[];
  meta_title_en: string;
  meta_title_ar: string;
  meta_description_en: string;
  meta_description_ar: string;
  status: 'published' | 'draft';
  updated_at: string;
}

const DEFAULT_DATA: ReturnsExchangePageData = {
  hero_heading_en: 'Returns & Exchange',
  hero_heading_ar: 'الإرجاع والاستبدال',
  hero_bg_color: '#0f172a',
  introduction_en: 'At Mayar, we want you to be completely satisfied with your purchase. If you\'re not happy with your order, we offer a hassle-free returns and exchange process.',
  introduction_ar: 'في مايار، نريدك أن تكون راضياً تماماً عن مشترياتك. إذا لم تكن سعيداً بطلبك، نقدم لك عملية إرجاع واستبدال سهلة وخالية من المتاعب.',
  sections: [
    { id: crypto.randomUUID(), title_en: 'Return Eligibility', title_ar: 'شروط الإرجاع', content_en: 'Items may be returned within 14 days of delivery. Products must be unused, in their original packaging, and in the same condition as received. All tags and labels must be intact.', content_ar: 'يمكن إرجاع المنتجات خلال 14 يوماً من تاريخ التسليم. يجب أن تكون المنتجات غير مستخدمة وفي عبوتها الأصلية وبنفس الحالة التي استُلمت بها. يجب أن تكون جميع البطاقات والملصقات سليمة.', sort_order: 1 },
    { id: crypto.randomUUID(), title_en: 'Exchange Eligibility', title_ar: 'شروط الاستبدال', content_en: 'Exchanges are available for items of the same value or higher (with the difference payable by the customer). The item must meet the same conditions as returns.', content_ar: 'يتوفر الاستبدال للمنتجات ذات القيمة المماثلة أو الأعلى (مع دفع العميل للفرق). يجب أن تستوفي المنتجات نفس شروط الإرجاع.', sort_order: 2 },
    { id: crypto.randomUUID(), title_en: 'Return Time Window', title_ar: 'مدة الإرجاع', content_en: 'You have 14 calendar days from the date of delivery to initiate a return or exchange request. Requests made after this period will not be accepted.', content_ar: 'لديك 14 يوماً تقويمياً من تاريخ التسليم لبدء طلب الإرجاع أو الاستبدال. لن يتم قبول الطلبات المقدمة بعد هذه المدة.', sort_order: 3 },
    { id: crypto.randomUUID(), title_en: 'Damaged or Wrong Items', title_ar: 'المنتجات التالفة أو الخاطئة', content_en: 'If you receive a damaged or incorrect item, please contact our support team within 48 hours of delivery. We will arrange a free return pickup and send the correct item or issue a full refund.', content_ar: 'إذا استلمت منتجاً تالفاً أو غير صحيح، يرجى التواصل مع فريق الدعم لدينا خلال 48 ساعة من التسليم. سنرتب استلام المنتج مجاناً وإرسال المنتج الصحيح أو استرداد المبلغ كاملاً.', sort_order: 4 },
    { id: crypto.randomUUID(), title_en: 'Non-Returnable Items', title_ar: 'المنتجات غير القابلة للإرجاع', content_en: 'Certain items cannot be returned including: intimate apparel, swimwear, beauty products that have been opened or used, personalized or customized items, and gift cards.', content_ar: 'لا يمكن إرجاع بعض المنتجات، بما في ذلك: الملابس الداخلية، وملابس السباحة، ومنتجات التجميل التي تم فتحها أو استخدامها، والمنتجات المخصصة أو المعدّلة، وبطاقات الهدايا.', sort_order: 5 },
    { id: crypto.randomUUID(), title_en: 'Refund Timeline', title_ar: 'مدة الاسترداد', content_en: 'Once your return is received and inspected, we will process your refund within 5–7 business days. The refund will be credited to your original payment method.', content_ar: 'بعد استلام مرتجعاتك وفحصها، سنعالج استرداد مبلغك خلال 5–7 أيام عمل. سيُضاف المبلغ إلى طريقة الدفع الأصلية.', sort_order: 6 },
    { id: crypto.randomUUID(), title_en: 'How to Request a Return', title_ar: 'كيفية طلب الإرجاع', content_en: 'To initiate a return or exchange, contact our customer support team via email at mayaralmiya@gmail.com or call +965 50404099 during working hours (9:00 AM – 5:00 PM). Our team will guide you through the process.', content_ar: 'لبدء طلب إرجاع أو استبدال، تواصل مع فريق دعم العملاء عبر البريد الإلكتروني mayaralmiya@gmail.com أو اتصل على +965 50404099 خلال ساعات العمل (9:00 صباحاً – 5:00 مساءً). سيرشدك فريقنا خلال العملية.', sort_order: 7 },
  ],
  meta_title_en: 'Returns & Exchange – Mayar',
  meta_title_ar: 'الإرجاع والاستبدال – مايار',
  meta_description_en: "Learn about Mayar's hassle-free returns and exchange policy. Items can be returned within 14 days of delivery.",
  meta_description_ar: 'تعرف على سياسة الإرجاع والاستبدال السهلة لدى مايار. يمكن إرجاع المنتجات خلال 14 يوماً من تاريخ التسليم.',
  status: 'draft',
  updated_at: new Date().toISOString(),
};

let data: ReturnsExchangePageData = { ...DEFAULT_DATA, sections: DEFAULT_DATA.sections.map((s) => ({ ...s })) };

export const returnsExchangeService = {
  async getData(): Promise<ReturnsExchangePageData> {
    return { ...data, sections: data.sections.map((s) => ({ ...s })) };
  },
  async saveData(incoming: ReturnsExchangePageData): Promise<ReturnsExchangePageData> {
    await new Promise((r) => setTimeout(r, 500));
    data = { ...incoming, updated_at: new Date().toISOString(), sections: incoming.sections.map((s) => ({ ...s })) };
    return { ...data, sections: data.sections.map((s) => ({ ...s })) };
  },
};

registerSearchProvider('returns-exchange', (q) => {
  const lower = q.toLowerCase();
  if ('returns'.includes(lower) || 'exchange'.includes(lower) || 'refund'.includes(lower)) {
    return [{ id: 'returns-exchange-page', title: 'Returns & Exchange', subtitle: 'Manage Returns & Exchange page', category: 'Pages', path: '/pages/returns-exchange' }];
  }
  return [];
});
