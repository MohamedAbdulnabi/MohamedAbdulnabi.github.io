import { L, Localized } from '../core/language';

export const PROFILE = {
  name: L('Mohamed Abdulnabi', 'محمد عبد النبي'),
  title: L('Full-Stack .NET & Angular Developer', 'مطوّر Full-Stack بـ .NET وAngular'),
  location: L('Cairo, Egypt', 'القاهرة، مصر'),
  summary: L(
    'I build web applications for companies: ASP.NET MVC, Web API and SQL Server on the back end, Angular on the front end. I care about clean code that is easy to maintain.',
    'أبني تطبيقات ويب للشركات: ASP.NET MVC وWeb API وSQL Server في الخلفية، وAngular في الواجهة. أهتم بكود نظيف وسهل الصيانة.',
  ),
  github: 'https://github.com/MohamedAbdulnabi',
  linkedin: 'https://www.linkedin.com/in/mohamed-abdulnabi-472803394',
  facebook: 'https://www.facebook.com/MohamedAbdulnabiMobarak',
} as const;

export type SocialIcon = 'github' | 'linkedin' | 'facebook' | 'whatsapp' | 'email' | 'leetcode' | 'codeforces';

export interface SocialLink {
  readonly icon: SocialIcon;
  /** Brand names stay as they are. Only the email link has a label that changes with the language. */
  readonly label: string | Localized;
  readonly href: string;
}

export const SOCIAL_LINKS: readonly SocialLink[] = [
  { icon: 'github', label: 'GitHub', href: PROFILE.github },
  { icon: 'linkedin', label: 'LinkedIn', href: PROFILE.linkedin },
  { icon: 'facebook', label: 'Facebook', href: PROFILE.facebook },
  { icon: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/201017060376' },
  { icon: 'email', label: L('Email', 'الإيميل'), href: 'mailto:engmohamedabdulnabi@gmail.com' },
  { icon: 'leetcode', label: 'LeetCode', href: 'https://leetcode.com/u/Mohamed_Abdulnabi/' },
  { icon: 'codeforces', label: 'Codeforces', href: 'https://codeforces.com/profile/Mohamed_Abdulnabi' },
];

export interface ContactInfo {
  readonly email: string;
  /** Leave null to keep the phone number off the public site. */
  readonly phone: string | null;
  /** Set to the CV file once the final CV is ready, for example 'cv/Mohamed_Abdulnabi_CV_EN.pdf'. Null hides the button. */
  readonly cvUrl: string | null;
}

export const CONTACT: ContactInfo = {
  email: 'engmohamedabdulnabi@gmail.com',
  phone: null,
  cvUrl: null,
};

/** Roles shown by the typing effect in the hero. */
export const TYPING_ROLES: readonly Localized[] = [
  L('Software Engineer', 'مهندس برمجيات'),
  L('Full-Stack Developer', 'مطوّر Full-Stack'),
  L('.NET Developer', 'مطوّر .NET'),
  L('Angular Developer', 'مطوّر Angular'),
];

export const PORTRAIT_ALT: Localized = L('Portrait of Mohamed Abdulnabi', 'صورة محمد عبد النبي');

/** Put a file in web/public/images and set its path here, for example 'images/about.jpg'. Null hides the photo. */
export const ABOUT_PHOTO: string | null = 'images/about.jpg';

export const ABOUT_PHOTO_ALT: Localized = L(
  'Mohamed Abdulnabi in a burgundy sweater, wearing a watch',
  'محمد عبد النبي بسويتر بورجندي ويرتدي ساعة',
);

export const ABOUT_TEXT: readonly Localized[] = [
  L(
    'I am a software engineer in Cairo. I build complete web applications, from the database to the screen the user sees.',
    'أنا مهندس برمجيات في القاهرة. أبني تطبيقات ويب متكاملة، من قاعدة البيانات حتى الشاشة التي يراها المستخدم.',
  ),
  L(
    'At work I build and improve the screens and services of a large operations platform as part of a team. On my own time I keep learning and build small open-source projects.',
    'في عملي أبني وأطوّر شاشات وخدمات منصة تشغيل كبيرة ضمن فريق. وفي وقتي الخاص أتعلم باستمرار وأبني مشاريع صغيرة مفتوحة المصدر.',
  ),
];

export const EDUCATION = {
  school: L('Zagazig University', 'جامعة الزقازيق'),
  degree: L('Faculty of Computer & Information Sciences', 'كلية الحاسبات والمعلومات'),
  year: '2022',
} as const;

export interface Service {
  readonly title: Localized;
  readonly text: Localized;
  readonly points: readonly Localized[];
}

export const SERVICES: readonly Service[] = [
  {
    title: L('Back end and APIs', 'الواجهة الخلفية والـ APIs'),
    text: L(
      'Reliable web applications and APIs built with .NET and SQL Server.',
      'تطبيقات ويب وواجهات برمجية موثوقة مبنية بـ .NET وSQL Server.',
    ),
    points: [
      L('Web applications and APIs', 'تطبيقات ويب وواجهات برمجية'),
      L('Clean, maintainable code', 'كود منظم وسهل الصيانة'),
      L('Fixing and improving existing systems', 'إصلاح الأنظمة الحالية وتطويرها'),
    ],
  },
  {
    title: L('Front end', 'الواجهة الأمامية'),
    text: L('Modern, responsive interfaces built with Angular.', 'واجهات حديثة ومتجاوبة مبنية بـ Angular.'),
    points: [
      L('Responsive design for every screen', 'تصميم متجاوب مع كل الشاشات'),
      L('Arabic and English support', 'دعم العربية والإنجليزية'),
      L('Tested, easy-to-use screens', 'شاشات سهلة الاستخدام ومختبرة'),
    ],
  },
  {
    title: L('Complete web applications', 'تطبيقات ويب متكاملة'),
    text: L('From the first idea to a working application online.', 'من الفكرة الأولى لحد تطبيق شغال على الإنترنت.'),
    points: [
      L('Planning and building the whole application', 'تخطيط وبناء التطبيق كله'),
      L('Connecting the front end with the back end', 'ربط الواجهة الأمامية بالخلفية'),
      L('Ongoing support and new features', 'دعم مستمر وإضافة مزايا جديدة'),
    ],
  },
];

export interface Stat {
  readonly value: string;
  readonly label: Localized;
}

/** Years run from the first internship in October 2025. Projects are the ones listed on this site. */
export const STATS: readonly Stat[] = [
  { value: '1+', label: L('Years of experience', 'سنوات الخبرة') },
  { value: '6', label: L('Projects', 'مشاريع') },
  { value: '2', label: L('Companies', 'شركات') },
  { value: '3', label: L('Main technologies: .NET, Angular and SQL Server', 'تقنيات أساسية: .NET وAngular وSQL Server') },
];

export interface SkillGroup {
  readonly title: Localized;
  readonly items: readonly string[];
}

export const SKILL_GROUPS: readonly SkillGroup[] = [
  { title: L('Back end', 'الواجهة الخلفية'), items: ['C#', 'ASP.NET MVC 5', 'ASP.NET Web API', 'Entity Framework 6', 'LINQ', 'Autofac'] },
  { title: L('Front end', 'الواجهة الأمامية'), items: ['Angular 21', 'TypeScript', 'RxJS', 'PrimeNG', 'JavaScript', 'HTML5', 'CSS3'] },
  { title: L('Data', 'البيانات'), items: ['SQL Server', 'DevExpress Reports'] },
  { title: L('Engineering', 'الهندسة'), items: ['OOP', 'Layered architecture', 'Unit testing', 'Git', 'MSBuild', 'npm'] },
];

export interface Role {
  readonly period: Localized;
  readonly title: Localized;
  readonly org: string;
  readonly note: Localized;
}

export const ROLES: readonly Role[] = [
  {
    period: L('Dec 2025 – Present', 'ديسمبر 2025 – الآن'),
    title: L('Software Engineer', 'مهندس برمجيات'),
    org: 'Metla',
    note: L('Building and improving enterprise web applications', 'بناء وتطوير تطبيقات ويب للمؤسسات'),
  },
  {
    period: L('Oct 2025 – Dec 2025', 'أكتوبر 2025 – ديسمبر 2025'),
    title: L('Full-Stack Developer Intern', 'متدرّب مطوّر Full-Stack'),
    org: 'DATA C',
    note: L('Remote internship', 'تدريب عن بُعد'),
  },
];

export interface TimelineEntry {
  readonly period: Localized;
  readonly text: Localized;
}

/** Months come from the commit history of the platform's repositories. */
export const WORK_TIMELINE: readonly TimelineEntry[] = [
  { period: L('Feb 2026', 'فبراير 2026'), text: L('ASP.NET MVC: my first screens on the web portal', 'ASP.NET MVC: أول شاشاتي في بوابة الويب') },
  {
    period: L('Apr – Jun 2026', 'أبريل – يونيو 2026'),
    text: L('ASP.NET MVC: new screens and updates to existing modules', 'ASP.NET MVC: شاشات جديدة وتطوير وحدات قائمة'),
  },
  {
    period: L('Apr – Jun 2026', 'أبريل – يونيو 2026'),
    text: L('Web API: endpoints for the mobile app and a new rating module', 'Web API: نقاط اتصال لتطبيق الموبايل ووحدة تقييم جديدة'),
  },
  { period: L('May – Aug 2026', 'مايو – أغسطس 2026'), text: L('ASP.NET MVC: reports for several modules', 'ASP.NET MVC: تقارير لعدة وحدات') },
  { period: L('Sep 2026', 'سبتمبر 2026'), text: L('ASP.NET MVC: contract generation', 'ASP.NET MVC: إنشاء العقود') },
  {
    period: L('Oct – Nov 2026', 'أكتوبر – نوفمبر 2026'),
    text: L('Web API: dynamic report export and page permission checks', 'Web API: تصدير التقارير الديناميكية والتحقق من صلاحيات الصفحات'),
  },
  {
    period: L('Oct – Nov 2026', 'أكتوبر – نوفمبر 2026'),
    text: L('Angular 21: the reports center front end', 'Angular 21: واجهة مركز التقارير'),
  },
  {
    period: L('Nov – Dec 2026', 'نوفمبر – ديسمبر 2026'),
    text: L('Improvements and production fixes in MVC, Angular and the API', 'تحسينات وإصلاحات في بيئة الإنتاج على MVC وAngular والـ API'),
  },
];

export type ProjectKind = 'work' | 'open';

export interface Project {
  readonly slug: string;
  readonly kind: ProjectKind;
  readonly title: Localized;
  readonly tagline: Localized;
  readonly description: Localized;
  readonly highlights: readonly Localized[];
  readonly stack: readonly string[];
  /** Work projects have no public code, so they have no repository link. */
  readonly repo?: string;
  readonly period?: Localized;
  /** Screenshots shown on the project page. Put the files in web/public/images and list their paths here. */
  readonly images?: readonly string[];
}

export const PROJECTS: readonly Project[] = [
  {
    slug: 'web-portal-mvc',
    kind: 'work',
    period: L('Feb – Dec 2026', 'فبراير – ديسمبر 2026'),
    title: L('Enterprise web portal (ASP.NET MVC)', 'بوابة ويب للمؤسسات (ASP.NET MVC)'),
    tagline: L('New screens and features across many modules of a large platform.', 'شاشات وميزات جديدة في وحدات كثيرة من منصة كبيرة.'),
    description: L(
      'As part of a team, I build and improve a large ASP.NET MVC application used by many departments.',
      'ضمن فريق، أبني وأطوّر تطبيق ASP.NET MVC كبيرًا تستخدمه أقسام كثيرة.',
    ),
    highlights: [
      L('New management and inquiry screens', 'شاشات إدارة واستعلام جديدة'),
      L('Updates to existing modules', 'تحديثات على وحدات قائمة'),
      L('Printable documents and reports', 'مستندات وتقارير قابلة للطباعة'),
      L('Fixes and improvements in production', 'إصلاحات وتحسينات في بيئة الإنتاج'),
    ],
    stack: ['C#', 'ASP.NET MVC 5', 'Entity Framework 6', 'SQL Server', 'jQuery', 'Autofac'],
  },
  {
    slug: 'web-api-services',
    kind: 'work',
    period: L('Apr – Nov 2026', 'أبريل – نوفمبر 2026'),
    title: L('Mobile app services (ASP.NET Core Web API)', 'خدمات تطبيق الموبايل (ASP.NET Core Web API)'),
    tagline: L('New services for the mobile app and a new rating module.', 'خدمات جديدة لتطبيق الموبايل ووحدة تقييم جديدة.'),
    description: L(
      "I added new services to the company's existing Web API, used by its mobile app.",
      'أضفت خدمات جديدة إلى الـ Web API القائم في الشركة، والذي يستخدمه تطبيق الموبايل.',
    ),
    highlights: [
      L('Services for the mobile app', 'خدمات لتطبيق الموبايل'),
      L('A new rating module', 'وحدة تقييم جديدة'),
      L('Page permission checks', 'التحقق من صلاحيات الصفحات'),
    ],
    stack: ['C#', 'ASP.NET Core 9', 'Entity Framework Core', 'SQL Server'],
  },
  {
    slug: 'seasonal-jobs-contracts',
    kind: 'work',
    period: L('Sep 2026', 'سبتمبر 2026'),
    title: L('Contract generation (ASP.NET MVC)', 'إنشاء العقود (ASP.NET MVC)'),
    tagline: L('Creating staff contracts from ready-made templates.', 'إنشاء عقود الموظفين من نماذج جاهزة.'),
    description: L(
      "Each company keeps its own contract template, and the system fills it with the employee's data.",
      'لكل شركة نموذج عقد خاص بها، ويملؤه النظام ببيانات الموظف.',
    ),
    highlights: [
      L('Uploading and managing contract templates', 'رفع نماذج العقود وإدارتها'),
      L('Generating contracts automatically', 'إنشاء العقود تلقائيًا'),
      L('Printing contracts', 'طباعة العقود'),
    ],
    stack: ['C#', 'ASP.NET MVC 5', 'Entity Framework 6', 'SQL Server'],
  },
  {
    slug: 'reports-center-angular',
    kind: 'work',
    period: L('Oct – Nov 2026', 'أكتوبر – نوفمبر 2026'),
    title: L('Angular front end (Angular 21)', 'واجهة Angular (Angular 21)'),
    tagline: L("Modern, responsive screens in the company's Angular application.", 'شاشات حديثة ومتجاوبة في تطبيق Angular الخاص بالشركة.'),
    description: L(
      "I built the front end of new pages in an existing Angular application, working with the company's API.",
      'بنيت الواجهة الأمامية لصفحات جديدة داخل تطبيق Angular قائم، بالتكامل مع الـ API الخاص بالشركة.',
    ),
    highlights: [
      L('Pages with search and filters', 'صفحات بالبحث والفلاتر'),
      L('Viewing and exporting data', 'عرض البيانات وتصديرها'),
      L('Arabic and English, with dark mode', 'العربية والإنجليزية، مع الوضع الداكن'),
    ],
    stack: ['Angular 21', 'TypeScript', 'RxJS', 'Signals'],
  },
  {
    slug: 'universal-report-engine',
    kind: 'open',
    title: L('Universal Report Engine', 'محرك التقارير العام'),
    tagline: L(
      'A .NET library that creates reports from data the application already has.',
      'مكتبة .NET تنشئ التقارير من البيانات الموجودة في التطبيق.',
    ),
    description: L(
      'Adding a new report takes very little code, and the reports can be exported to common formats.',
      'إضافة تقرير جديد تحتاج كودًا قليلًا جدًا، ويمكن تصدير التقارير إلى صيغ شائعة.',
    ),
    highlights: [
      L('Reports built automatically from existing data', 'تقارير تُبنى تلقائيًا من البيانات الموجودة'),
      L('Export to CSV and HTML', 'التصدير إلى CSV وHTML'),
      L('Secure, tested code', 'كود آمن ومختبر'),
    ],
    stack: ['C#', '.NET 10', 'ASP.NET Core', 'xUnit', 'GitHub Actions'],
    repo: 'https://github.com/MohamedAbdulnabi/universal-report-engine',
  },
  {
    slug: 'universal-report-console',
    kind: 'open',
    title: L('Universal Report Console', 'مركز التقارير العام'),
    tagline: L('An Angular interface that shows any report the server offers.', 'واجهة Angular تعرض أي تقرير يوفره السيرفر.'),
    description: L(
      'New reports appear in the interface without any change to its code.',
      'التقارير الجديدة تظهر في الواجهة دون أي تغيير في كودها.',
    ),
    highlights: [
      L('Filters and columns built automatically', 'فلاتر وأعمدة تُبنى تلقائيًا'),
      L('Export to common formats', 'التصدير إلى صيغ شائعة'),
      L('Arabic and English, with dark mode', 'العربية والإنجليزية، مع الوضع الداكن'),
    ],
    stack: ['Angular 21', 'TypeScript', 'Signals', 'Vitest', 'GitHub Actions'],
    repo: 'https://github.com/MohamedAbdulnabi/universal-report-console',
  },
];

export const WORK_PROJECTS: readonly Project[] = PROJECTS.filter((p) => p.kind === 'work');
export const OPEN_PROJECTS: readonly Project[] = PROJECTS.filter((p) => p.kind === 'open');

export function projectBySlug(slug: string | null | undefined): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
