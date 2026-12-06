import { L, Localized } from '../core/language';

export interface PolicySection {
  readonly title: Localized;
  readonly text: Localized;
  /** Ends the paragraph with the contact email address. */
  readonly withEmail?: boolean;
}

/** Every statement here describes what the site and the API actually do. Update it when that changes. */
export const PRIVACY_POLICY = {
  title: L('Privacy Policy', 'سياسة الخصوصية'),
  updated: L('Last updated: December 2026', 'آخر تحديث: ديسمبر 2026'),
  back: L('Back to home', 'العودة إلى الرئيسية'),
  intro: L(
    'This site is my personal portfolio. This page explains what information it collects and what I do with it. In short: only what you send me through the contact form.',
    'هذا الموقع هو معرض أعمالي الشخصي. توضّح هذه الصفحة المعلومات التي يجمعها الموقع وما أفعله بها. باختصار: فقط ما ترسله لي عبر نموذج التواصل.',
  ),
  sections: [
    {
      title: L('What the contact form collects', 'ما يجمعه نموذج التواصل'),
      text: L(
        'When you send a message, the form sends your name, your email address and your message to FormSubmit (formsubmit.co), a form service that forwards them to my email inbox. I use them only to read your message and to reply to you.',
        'عندما ترسل رسالة، يرسل النموذج اسمك وإيميلك ورسالتك إلى FormSubmit (formsubmit.co)، وهي خدمة نماذج تحوّلها إلى بريدي الإلكتروني. أستخدمها فقط لقراءة رسالتك والرد عليك.',
      ),
    },
    {
      title: L('What I do not collect', 'ما لا يجمعه الموقع'),
      text: L(
        'The site sets no cookies and uses no analytics, advertising or tracking scripts. It does not load fonts or scripts from other services.',
        'لا يستخدم الموقع ملفات تعريف الارتباط (الكوكيز)، ولا أي أدوات تحليل أو إعلانات أو تتبّع، ولا يحمّل خطوطًا أو سكربتات من خدمات أخرى.',
      ),
    },
    {
      title: L('Preferences saved in your browser', 'تفضيلات محفوظة في متصفحك'),
      text: L(
        "Your choice of language and of light or dark mode is saved in your browser's local storage, so the site remembers it on your next visit. It never leaves your device, and you can clear it in your browser settings.",
        'يُحفظ اختيارك للغة وللوضع الفاتح أو الداكن في التخزين المحلي لمتصفحك، ليتذكّره الموقع في زيارتك التالية. لا يغادر هذا الاختيار جهازك أبدًا، ويمكنك مسحه من إعدادات المتصفح.',
      ),
    },
    {
      title: L('Protection against spam', 'الحماية من الرسائل المزعجة'),
      text: L(
        'The form has a hidden field that people never see. When an automated program fills it in, the message is dropped and never sent.',
        'في النموذج حقل مخفي لا يراه الناس. عندما يملؤه برنامج آلي، تُهمَل الرسالة ولا تُرسل.',
      ),
    },
    {
      title: L('Sharing and storage', 'المشاركة والتخزين'),
      text: L(
        'I do not sell, rent or share your information with anyone. Messages reach me by email through FormSubmit, whose own privacy policy covers that delivery, and I keep them only as long as I need to reply and follow up. The site is hosted on GitHub Pages, which may keep standard technical logs, such as IP addresses and request times.',
        'لا أبيع معلوماتك ولا أؤجّرها ولا أشاركها مع أي أحد. تصلني الرسائل بالبريد الإلكتروني عبر FormSubmit، وتنطبق سياسة الخصوصية الخاصة بها على هذا التوصيل، وأحتفظ بها فقط للمدة التي أحتاجها للرد والمتابعة. الموقع مستضاف على GitHub Pages، التي قد تحتفظ بسجلات تقنية معتادة، مثل عناوين IP وأوقات الطلبات.',
      ),
    },
    {
      title: L('Links to other sites', 'روابط لمواقع أخرى'),
      text: L(
        'The links to GitHub, LinkedIn, Facebook, WhatsApp, LeetCode and Codeforces take you to those services, and their own privacy policies apply there.',
        'روابط GitHub وLinkedIn وFacebook وWhatsApp وLeetCode وCodeforces تنقلك إلى تلك الخدمات، وهناك تنطبق سياسات الخصوصية الخاصة بها.',
      ),
    },
    {
      title: L('Your rights and how to reach me', 'حقوقك وكيف تتواصل معي'),
      text: L(
        'To ask a question about this policy, or to see, correct or delete a message you sent, write to me at:',
        'لأي سؤال عن هذه السياسة، أو لطلب الاطلاع على رسالة أرسلتها أو تصحيحها أو حذفها، راسلني على:',
      ),
      withEmail: true,
    },
    {
      title: L('Changes to this policy', 'التغييرات على هذه السياسة'),
      text: L(
        'If this policy changes, I will update this page and the date at the top.',
        'إذا تغيّرت هذه السياسة، سأحدّث هذه الصفحة والتاريخ المذكور في أعلاها.',
      ),
    },
  ] as readonly PolicySection[],
} as const;
