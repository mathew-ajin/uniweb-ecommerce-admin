import { registerSearchProvider } from './searchService';

export interface TermsSection {
  id: string;
  title_en: string;
  title_ar: string;
  content_en: string;
  content_ar: string;
  sort_order: number;
}

export interface TermsConditionsPageData {
  hero_heading_en: string;
  hero_heading_ar: string;
  hero_bg_color: string;
  introduction_en: string;
  introduction_ar: string;
  sections: TermsSection[];
  contact_heading_en: string;
  contact_heading_ar: string;
  contact_text_en: string;
  contact_text_ar: string;
  meta_title_en: string;
  meta_title_ar: string;
  meta_description_en: string;
  meta_description_ar: string;
  status: 'published' | 'draft';
  updated_at: string;
}

const DEFAULT_DATA: TermsConditionsPageData = {
  hero_heading_en: 'Terms & Conditions',
  hero_heading_ar: 'الشروط والأحكام',
  hero_bg_color: '#0f172a',
  introduction_en: 'By using Mayar International services, you agree to comply with and be bound by the following terms and conditions.',
  introduction_ar: 'باستخدامك لخدمات مايار الدولية، فإنك توافق على الامتثال والالتزام بالشروط والأحكام التالية.',
  sections: [
    { id: crypto.randomUUID(), title_en: 'Overview of the Service', title_ar: 'نظرة عامة على الخدمة', content_en: 'Mayar International provides e-commerce and delivery services enabling customers to browse, purchase, and receive products at their doorstep. We manage order fulfillment, delivery logistics, and payment processing to ensure a seamless shopping experience.', content_ar: 'تقدم مايار الدولية خدمات التجارة الإلكترونية والتوصيل التي تتيح للعملاء تصفح المنتجات وشرائها واستلامها على أبوابهم. نحن ندير تنفيذ الطلبات ولوجستيات التوصيل ومعالجة المدفوعات لضمان تجربة تسوق سلسة.', sort_order: 1 },
    { id: crypto.randomUUID(), title_en: 'User Responsibilities', title_ar: 'مسؤوليات المستخدم', content_en: 'As a customer, you agree to provide accurate information for order processing and delivery. You agree not to misuse the platform, including engaging in fraudulent activities or altering order details. All platform functionalities should be used for their intended purpose only.', content_ar: 'بصفتك عميلاً، توافق على تقديم معلومات دقيقة لمعالجة الطلبات والتوصيل. توافق على عدم إساءة استخدام المنصة، بما في ذلك الانخراط في أنشطة احتيالية أو تغيير تفاصيل الطلبات. يجب استخدام جميع وظائف المنصة للأغراض المقصودة منها فقط.', sort_order: 2 },
    { id: crypto.randomUUID(), title_en: 'Delivery and Payment', title_ar: 'التوصيل والدفع', content_en: 'Orders will be processed and delivered based on availability and your selected delivery method. Payment is collected at the time of order placement via the available payment methods (KNET, Visa, Mastercard, Apple Pay, or cash on delivery where available).', content_ar: 'ستتم معالجة الطلبات وتسليمها بناءً على التوافر وطريقة التوصيل التي اخترتها. يتم تحصيل الدفع عند تقديم الطلب عبر طرق الدفع المتاحة (كي-نت، فيزا، ماستركارد، آبل باي، أو الدفع عند الاستلام حيث يتوفر).', sort_order: 3 },
    { id: crypto.randomUUID(), title_en: 'Data Privacy', title_ar: 'خصوصية البيانات', content_en: 'By using our services, you acknowledge that your personal and order-related information will be collected, stored, and processed as described in our Privacy Policy.', content_ar: 'باستخدام خدماتنا، تُقر بأن معلوماتك الشخصية والمتعلقة بالطلبات ستُجمع وتُخزَّن وتُعالَج كما هو موضح في سياسة الخصوصية لدينا.', sort_order: 4 },
    { id: crypto.randomUUID(), title_en: 'Restrictions', title_ar: 'القيود', content_en: 'You may not modify, reverse-engineer, or tamper with the platform or any content provided by Mayar International. Use of the platform for any illegal, fraudulent, or unauthorized purposes is strictly prohibited.', content_ar: 'لا يحق لك تعديل المنصة أو إجراء هندسة عكسية عليها أو التلاعب بها أو بأي محتوى تقدمه مايار الدولية. يُحظر تماماً استخدام المنصة لأي أغراض غير قانونية أو احتيالية أو غير مصرح بها.', sort_order: 5 },
    { id: crypto.randomUUID(), title_en: 'Termination', title_ar: 'إنهاء الخدمة', content_en: 'Mayar International reserves the right to suspend or terminate your access to the platform at any time for violations of these Terms & Conditions.', content_ar: 'تحتفظ مايار الدولية بالحق في تعليق أو إنهاء وصولك إلى المنصة في أي وقت في حالة انتهاك هذه الشروط والأحكام.', sort_order: 6 },
    { id: crypto.randomUUID(), title_en: 'Liability', title_ar: 'المسؤولية القانونية', content_en: 'Mayar International is not liable for any direct, indirect, or consequential losses arising from the use or inability to use the platform. We make no warranties regarding the accuracy or reliability of the platform\'s performance.', content_ar: 'لا تتحمل مايار الدولية المسؤولية عن أي خسائر مباشرة أو غير مباشرة أو تبعية ناجمة عن استخدام المنصة أو عدم القدرة على استخدامها. لا نقدم أي ضمانات تتعلق بدقة أداء المنصة أو موثوقيتها.', sort_order: 7 },
    { id: crypto.randomUUID(), title_en: 'Changes to Terms', title_ar: 'التغييرات على الشروط', content_en: 'Mayar International reserves the right to modify these Terms & Conditions at any time. Continued use of the platform after changes have been posted will signify your acceptance.', content_ar: 'تحتفظ مايار الدولية بالحق في تعديل هذه الشروط والأحكام في أي وقت. استمرار استخدام المنصة بعد نشر التغييرات يُعدّ موافقة منك عليها.', sort_order: 8 },
    { id: crypto.randomUUID(), title_en: 'Governing Law', title_ar: 'القانون الحاكم', content_en: 'These Terms & Conditions shall be governed by and construed in accordance with the laws of the State of Kuwait.', content_ar: 'تخضع هذه الشروط والأحكام وتُفسَّر وفقاً لقوانين دولة الكويت.', sort_order: 9 },
  ],
  contact_heading_en: 'Contact Us',
  contact_heading_ar: 'اتصل بنا',
  contact_text_en: 'For any questions or concerns regarding these Terms & Conditions, please contact us at mayaralmiya@gmail.com or call +965 50404099.',
  contact_text_ar: 'لأي استفسارات أو مخاوف تتعلق بهذه الشروط والأحكام، يرجى التواصل معنا عبر mayaralmiya@gmail.com أو الاتصال على +965 50404099.',
  meta_title_en: 'Terms & Conditions – Mayar',
  meta_title_ar: 'الشروط والأحكام – مايار',
  meta_description_en: "Read Mayar International's Terms & Conditions. Learn about user responsibilities, payments, data privacy, restrictions, and governing law.",
  meta_description_ar: 'اقرأ شروط وأحكام مايار الدولية. تعرف على مسؤوليات المستخدم والمدفوعات وخصوصية البيانات والقيود والقانون الحاكم.',
  status: 'draft',
  updated_at: new Date().toISOString(),
};

let data: TermsConditionsPageData = { ...DEFAULT_DATA, sections: DEFAULT_DATA.sections.map((s) => ({ ...s })) };

export const termsConditionsService = {
  async getData(): Promise<TermsConditionsPageData> {
    return { ...data, sections: data.sections.map((s) => ({ ...s })) };
  },
  async saveData(incoming: TermsConditionsPageData): Promise<TermsConditionsPageData> {
    await new Promise((r) => setTimeout(r, 500));
    data = { ...incoming, updated_at: new Date().toISOString(), sections: incoming.sections.map((s) => ({ ...s })) };
    return { ...data, sections: data.sections.map((s) => ({ ...s })) };
  },
};

registerSearchProvider('terms-conditions', (q) => {
  const lower = q.toLowerCase();
  if ('terms'.includes(lower) || 'conditions'.includes(lower) || 'terms & conditions'.includes(lower)) {
    return [{ id: 'terms-conditions-page', title: 'Terms & Conditions', subtitle: 'Manage Terms & Conditions page', category: 'Pages', path: '/pages/terms-conditions' }];
  }
  return [];
});
