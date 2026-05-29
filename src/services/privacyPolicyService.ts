import { registerSearchProvider } from './searchService';

export interface PolicySection {
  id: string;
  title_en: string;
  title_ar: string;
  content_en: string;
  content_ar: string;
  sort_order: number;
  is_active: boolean;
}

export interface PrivacyPolicyData {
  hero_title_en: string;
  hero_title_ar: string;
  introduction_en: string;
  introduction_ar: string;
  sections: PolicySection[];
  contact_title_en: string;
  contact_title_ar: string;
  contact_message_en: string;
  contact_message_ar: string;
  contact_email: string;
  contact_phone: string;
  meta_title_en: string;
  meta_title_ar: string;
  meta_description_en: string;
  meta_description_ar: string;
  effective_date: string;
  last_revised_date: string;
  status: 'published' | 'draft';
  updated_at: string;
}

const id = () => crypto.randomUUID();

const DEFAULT_DATA: PrivacyPolicyData = {
  hero_title_en: 'Privacy Policy',
  hero_title_ar: '',
  introduction_en: 'At Mayar International, we value the privacy and security of our users. This privacy policy outlines how we collect, use, and safeguard your personal information. We collect data such as your name, contact details, and delivery address to enhance your shopping experience. We do not share your personal information with third parties, except as required by law or for operational purposes. By using our services, you consent to the collection and use of your data as outlined in this policy.',
  introduction_ar: '',
  sections: [
    { id: id(), title_en: 'Information We Collect', title_ar: '', content_en: 'We collect the necessary data to ensure a seamless shopping experience. This includes personal identification information (name, email, phone number), delivery details (address, order history), payment information for processing transactions, and device information for app optimization.', content_ar: '', sort_order: 1, is_active: true },
    { id: id(), title_en: 'How We Use Your Information', title_ar: '', content_en: 'We use your personal data for order management and delivery processing, payment processing and transaction records, customer support for inquiries related to orders, service improvement through usage analysis, and compliance with legal obligations.', content_ar: '', sort_order: 2, is_active: true },
    { id: id(), title_en: 'Data Security', title_ar: '', content_en: 'We use industry-standard security measures to protect your data from unauthorized access, loss, alteration, or disclosure. However, no data transmission over the internet is entirely secure, and we cannot guarantee the absolute security of your information.', content_ar: '', sort_order: 3, is_active: true },
    { id: id(), title_en: 'Sharing Your Information', title_ar: '', content_en: 'We do not share your personal information with third parties, except with service providers who help manage operations and payment processing, in response to legal requests such as subpoenas or court orders, or in the event of a merger, acquisition, or sale of assets.', content_ar: '', sort_order: 4, is_active: true },
    { id: id(), title_en: 'Your Rights and Choices', title_ar: '', content_en: 'You have the right to access your data and make corrections, request deletion of your personal data in accordance with applicable laws, and opt-out of certain data collection practices by contacting us directly.', content_ar: '', sort_order: 5, is_active: true },
    { id: id(), title_en: 'Retention of Data', title_ar: '', content_en: 'We retain personal data only for as long as necessary to fulfill the purposes outlined in this Privacy Policy. Once data is no longer required, we will securely delete or anonymize it.', content_ar: '', sort_order: 6, is_active: true },
    { id: id(), title_en: "Children's Privacy", title_ar: '', content_en: 'Our services are not intended for use by children under the age of 13. We do not knowingly collect personal data from children. If we discover that we have inadvertently collected such data, we will take steps to delete it.', content_ar: '', sort_order: 7, is_active: true },
    { id: id(), title_en: 'Changes to This Privacy Policy', title_ar: '', content_en: 'We may update this Privacy Policy periodically. All changes will be posted on this page. We encourage you to review this policy periodically to stay informed about how we protect your data.', content_ar: '', sort_order: 8, is_active: true },
  ],
  contact_title_en: 'Contact Us',
  contact_title_ar: '',
  contact_message_en: 'For questions regarding this Privacy Policy or how we handle your data, please contact us at mayaralmiya@gmail.com or call +965 50404099.',
  contact_message_ar: '',
  contact_email: 'mayaralmiya@gmail.com',
  contact_phone: '+965 50404099',
  meta_title_en: 'Privacy Policy | Mayar International',
  meta_title_ar: '',
  meta_description_en: 'Read the Mayar International privacy policy to understand how we collect, use, and protect your personal information.',
  meta_description_ar: '',
  effective_date: '',
  last_revised_date: '',
  status: 'published',
  updated_at: new Date().toISOString(),
};

let storedData: PrivacyPolicyData = { ...DEFAULT_DATA };

export const privacyPolicyService = {
  async getData(): Promise<PrivacyPolicyData> {
    return JSON.parse(JSON.stringify(storedData));
  },
  async saveData(data: PrivacyPolicyData): Promise<PrivacyPolicyData> {
    storedData = { ...data, updated_at: new Date().toISOString() };
    return JSON.parse(JSON.stringify(storedData));
  },
};

registerSearchProvider('privacy-policy', (q) => {
  const lower = q.toLowerCase();
  if ('privacy policy'.includes(lower) || 'privacy'.includes(lower)) {
    return [{ id: 'privacy-policy', title: 'Privacy Policy', subtitle: 'Page editor', category: 'Pages', path: '/pages/privacy-policy' }];
  }
  return [];
});
