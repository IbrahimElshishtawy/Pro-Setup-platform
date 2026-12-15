import { ActivePage } from '../types/common';
import { Language } from '../i18n/LanguageContext';

export const SITE_URL = 'https://pro-setup-platform.web.app';
export const OG_IMAGE_URL = `${SITE_URL}/images/logo.png`;

export interface RouteSeoMeta {
  path: string;
  ar: { title: string; description: string; keywords: string };
  en: { title: string; description: string; keywords: string };
}

export const ROUTE_SEO: Record<ActivePage, RouteSeoMeta> = {
  home: {
    path: '/',
    ar: {
      title: 'PRO-SETUP | شركة برو سيت اب للدعاية والإعلان والتسويق والبرمجيات في المحلة الكبرى',
      description:
        'شركة PRO-SETUP (برو سيت اب) في المحلة الكبرى، الغربية، مصر — وكالة متكاملة للدعاية والإعلان، الحملات الإعلانية، الهوية البصرية، المونتاج وإنتاج الفيديو، كاميرات المراقبة، وتطوير المواقع والتطبيقات والبرمجيات.',
      keywords:
        'PRO-SETUP, PRO SETUP Egypt, شركة برو سيت اب, شركة دعاية وإعلان في المحلة الكبرى, شركات تسويق في المحلة الكبرى, تصميم مواقع في المحلة الكبرى, شركة برمجة في الغربية, تركيب كاميرات مراقبة في المحلة الكبرى, مونتاج فيديوهات إعلانية, تصميم هوية بصرية في الغربية',
    },
    en: {
      title: 'PRO-SETUP | Digital Solutions, Advertising & Software Agency in El Mahalla El Kubra, Egypt',
      description:
        'PRO-SETUP is a full-service digital solutions and advertising agency in El Mahalla El Kubra, Gharbia, Egypt. Advertising campaigns, graphic design, video production, CCTV surveillance, web, mobile, and custom software development.',
      keywords:
        'PRO-SETUP, PRO SETUP Egypt, Advertising Agency El Mahalla El Kubra, Digital Marketing Gharbia, Web Development Egypt, CCTV Installation El Mahalla, Video Production Egypt, Graphic Design Gharbia',
    },
  },
  services: {
    path: '/services',
    ar: {
      title: 'خدماتنا المتكاملة | PRO-SETUP — دعاية وإعلان، برمجيات، وكاميرات مراقبة',
      description:
        'استكشف خدمات PRO-SETUP في المحلة الكبرى والغربية: الدعاية والإعلان، الحملات الرقمية، التصميم الجرافيكي، إنتاج ومونتاج الفيديو، تركيب كاميرات المراقبة، وتطوير المواقع والتطبيقات.',
      keywords: 'خدمات برو سيت اب, دعاية وإعلان المحلة الكبرى, تصميم مواقع الغربية, كاميرات مراقبة المحلة الكبرى',
    },
    en: {
      title: 'Our Services | PRO-SETUP — Advertising, Software & Surveillance Solutions',
      description:
        'Explore PRO-SETUP integrated services: advertising & marketing, digital campaigns, visual identity, video editing & production, CCTV security systems, web & mobile development.',
      keywords: 'PRO-SETUP services, digital advertising Egypt, software development, CCTV installation',
    },
  },
  portfolio: {
    path: '/portfolio',
    ar: {
      title: 'معرض الأعمال والمشاريع الحقيقية | PRO-SETUP',
      description:
        'تصفح المشاريع الحقيقية التي نفذتها PRO-SETUP لعملائها في مصر: إعمار المصريين، كوبرا للدعاية والإعلان، مركز توصل، وKitchen Pro.',
      keywords: 'معرض أعمال PRO-SETUP, تصميم مواقع في المحلة الكبرى, مشاريع برمجية مصر, إعمار المصريين, Kitchen Pro, Cobra, Tosel',
    },
    en: {
      title: 'Real Project Portfolio | PRO-SETUP Egypt',
      description:
        'Explore real live websites and digital platforms delivered by PRO-SETUP: Aqar El Masryeen, Cobra Advertising, TOSEL Center, and Kitchen Pro.',
      keywords: 'PRO-SETUP portfolio, Egyptian web development agency, Aqar El Masryeen, Cobra, TOSEL, Kitchen Pro',
    },
  },
  'project-detail': {
    path: '/portfolio',
    ar: {
      title: 'تفاصيل المشروع | معرض أعمال PRO-SETUP',
      description: 'دراسة حالة وتفاصيل مشروع حقيقي من تنفيذ شركة PRO-SETUP للحلول الرقمية والدعاية والإعلان.',
      keywords: 'دراسة حالة, معرض أعمال برو سيت اب, تصميم مواقع, PRO-SETUP',
    },
    en: {
      title: 'Project Case Study | PRO-SETUP Portfolio',
      description: 'Detailed case study of a real live project delivered by PRO-SETUP Digital Solutions & Advertising Agency.',
      keywords: 'PRO-SETUP case study, web project Egypt, digital agency portfolio',
    },
  },
  'advertising-portfolio': {
    path: '/advertising-portfolio',
    ar: {
      title: 'معرض الفيديو والإعلانات | PRO-SETUP — مونتاج وإنتاج فيديوهات إعلانية',
      description:
        'شاهد أعمال PRO-SETUP في التصوير الاحترافي، المونتاج، وفيديوهات الريلز وتيك توك الإعلانية للعلامات التجارية والمشروعات في المحلة الكبرى ومصر.',
      keywords: 'مونتاج فيديوهات إعلانية, تصوير ريلز المحلة الكبرى, إنتاج فيديو إعلاني الغربية, PRO-SETUP Reels, TikTok',
    },
    en: {
      title: 'Video & Advertising Portfolio | PRO-SETUP Reels & Commercial Production',
      description:
        'Watch PRO-SETUP promotional videos, Facebook Reels, and TikTok advertising campaigns produced for brands and businesses in Egypt.',
      keywords: 'PRO-SETUP video portfolio, commercial video production Egypt, Reels production El Mahalla',
    },
  },
  about: {
    path: '/about',
    ar: {
      title: 'عن شركة PRO-SETUP | وكالة الحلول الرقمية والدعاية والإعلان في المحلة الكبرى',
      description:
        'تعرف على PRO-SETUP في المحلة الكبرى، محافظة الغربية — شريكك المتكامل في الدعاية والإعلان، الإنتاج المرئي، تطوير البرمجيات، وأنظمة المراقبة.',
      keywords: 'عن شركة برو سيت اب, PRO-SETUP المحلة الكبرى, وكالة دعاية وإعلان الغربية',
    },
    en: {
      title: 'About PRO-SETUP | Digital Solutions & Advertising Agency in Egypt',
      description:
        'Learn about PRO-SETUP in El Mahalla El Kubra, Gharbia, Egypt — your integrated partner for advertising, video production, software development, and security systems.',
      keywords: 'About PRO-SETUP, digital agency El Mahalla El Kubra, Egypt',
    },
  },
  contact: {
    path: '/contact',
    ar: {
      title: 'تواصل معنا والموقع | PRO-SETUP — المحلة الكبرى، الغربية',
      description:
        'تواصل مع فريق PRO-SETUP في المحلة الكبرى، شارع شعلان، حيان، متفرع من شارع الرجبي بجوار السكة الحديد. احجز استشارتك أو اطلب عرض سعر.',
      keywords: 'تواصل مع برو سيت اب, عنوان شركة PRO-SETUP المحلة الكبرى, رقم شركة برو سيت اب',
    },
    en: {
      title: 'Contact & Location | PRO-SETUP — El Mahalla El Kubra, Gharbia, Egypt',
      description:
        'Contact PRO-SETUP at Shaalan Street, Hayyan, branching from El-Regby Street, next to the railway, El Mahalla El Kubra, Gharbia, Egypt.',
      keywords: 'Contact PRO-SETUP, El Mahalla El Kubra agency address, Gharbia Egypt',
    },
  },
  process: {
    path: '/process',
    ar: {
      title: 'منهجية العمل | PRO-SETUP',
      description: 'تعرف على خطوات العمل في PRO-SETUP من دراسة المشروع والتخطيط حتى التنفيذ والإطلاق والمتابعة.',
      keywords: 'منهجية عمل PRO-SETUP, خطوات تنفيذ المشاريع',
    },
    en: {
      title: 'Our Workflow | PRO-SETUP',
      description: 'Discover how PRO-SETUP delivers advertising, branding, video, and software projects from discovery to launch.',
      keywords: 'PRO-SETUP workflow, agency process',
    },
  },
  'digital-marketing': {
    path: '/services/digital-marketing',
    ar: {
      title: 'التسويق الرقمي وإدارة الحملات | PRO-SETUP المحلة الكبرى',
      description: 'خدمات التسويق الإلكتروني وإدارة حسابات التواصل الاجتماعي والحملات الإعلانية الممولة في المحلة الكبرى والغربية ومصر.',
      keywords: 'شركات تسويق في المحلة الكبرى, تسويق إلكتروني الغربية, إدارة سوشيال ميديا',
    },
    en: {
      title: 'Digital Marketing & Social Media | PRO-SETUP Egypt',
      description: 'Performance-driven digital marketing, social media management, and paid advertising campaigns in Egypt.',
      keywords: 'digital marketing Egypt, social media agency El Mahalla',
    },
  },
  'design-branding': {
    path: '/services/design-branding',
    ar: {
      title: 'تصميم الهوية البصرية والجرافيك | PRO-SETUP الغربية',
      description: 'تصميم الشعارات والهوية البصرية المتكاملة وتصاميم السوشيال ميديا والمطبوعات التجارية في المحلة الكبرى والغربية.',
      keywords: 'تصميم هوية بصرية في الغربية, تصميم جرافيك المحلة الكبرى, تصميم شعارات',
    },
    en: {
      title: 'Graphic Design & Visual Identity | PRO-SETUP Egypt',
      description: 'Brand identity systems, logo design, commercial graphics, and UI/UX design crafted by PRO-SETUP.',
      keywords: 'graphic design Egypt, brand identity Gharbia',
    },
  },
  'software-technology': {
    path: '/services/software-technology',
    ar: {
      title: 'تطوير المواقع والتطبيقات والبرمجيات | PRO-SETUP الغربية',
      description: 'شركة برمجة في الغربية لتصميم مواقع الويب، تطبيقات الهواتف الذكية، والبرمجيات المخصصة والحلول الرقمية للشركات.',
      keywords: 'تصميم مواقع في المحلة الكبرى, شركة برمجة في الغربية, تطوير تطبيقات موبايل مصر',
    },
    en: {
      title: 'Web, Mobile & Custom Software Development | PRO-SETUP Egypt',
      description: 'Business websites, mobile applications, and custom software solutions built by PRO-SETUP.',
      keywords: 'web development Egypt, mobile apps, custom software Gharbia',
    },
  },
  'security-surveillance': {
    path: '/services/security-surveillance',
    ar: {
      title: 'تركيب كاميرات مراقبة وأنظمة أمنية | PRO-SETUP المحلة الكبرى',
      description: 'توريد وتركيب كاميرات المراقبة وأنظمة CCTV للمحلات والشركات والمصانع والمنازل في المحلة الكبرى والغربية.',
      keywords: 'تركيب كاميرات مراقبة في المحلة الكبرى, كاميرات مراقبة الغربية, أنظمة أمنية CCTV',
    },
    en: {
      title: 'CCTV & Surveillance Systems Installation | PRO-SETUP Egypt',
      description: 'Professional security camera installation and surveillance systems for businesses and facilities in El Mahalla El Kubra & Gharbia.',
      keywords: 'CCTV installation El Mahalla El Kubra, security cameras Gharbia',
    },
  },
  'photography-video': {
    path: '/services/photography-video',
    ar: {
      title: 'إنتاج الفيديو والمونتاج الاحترافي | PRO-SETUP المحلة الكبرى',
      description: 'خدمات التصوير التجاري، إنتاج الفيديوهات الإعلانية، والمونتاج الاحترافي للريلز وتيك توك في المحلة الكبرى والغربية.',
      keywords: 'مونتاج فيديوهات إعلانية, إنتاج فيديو المحلة الكبرى, تصوير تجاري الغربية',
    },
    en: {
      title: 'Video Production & Professional Montage | PRO-SETUP Egypt',
      description: 'Commercial videography, promotional content production, and professional video editing & montage.',
      keywords: 'video production Egypt, video editing El Mahalla',
    },
  },
  advertising: {
    path: '/services/advertising',
    ar: {
      title: 'الدعاية والإعلان والحملات الترويجية | PRO-SETUP المحلة الكبرى',
      description: 'شركة دعاية وإعلان في المحلة الكبرى لإدارة الحملات الترويجية، الإنتاج الإعلاني، والوصول للجمهور المستهدف.',
      keywords: 'شركة دعاية وإعلان في المحلة الكبرى, حملات إعلانية مصر, إعلانات ممولة',
    },
    en: {
      title: 'Advertising & Promotional Campaigns | PRO-SETUP Egypt',
      description: 'End-to-end advertising and promotional campaigns tailored for Egyptian businesses.',
      keywords: 'advertising agency El Mahalla El Kubra, promotional campaigns Egypt',
    },
  },
  faq: {
    path: '/faq',
    ar: {
      title: 'الأسئلة الشائعة | PRO-SETUP',
      description: 'إجابات على أكثر الأسئلة شيوعاً حول خدمات الدعاية والإعلان، البرمجيات، الإنتاج المرئي، وكاميرات المراقبة في PRO-SETUP.',
      keywords: 'الأسئلة الشائعة PRO-SETUP',
    },
    en: {
      title: 'Frequently Asked Questions | PRO-SETUP',
      description: 'Answers to common questions about PRO-SETUP advertising, software, video production, and CCTV services.',
      keywords: 'PRO-SETUP FAQ',
    },
  },
  'technical-services': {
    path: '/technical-services',
    ar: {
      title: 'الخدمات الفنية وصيانة الأجهزة | PRO-SETUP',
      description: 'خدمات فنية متخصصة وصيانة الهواتف الذكية والحلول التقنية من PRO-SETUP.',
      keywords: 'صيانة هواتف المحلة الكبرى, خدمات فنية PRO-SETUP',
    },
    en: {
      title: 'Technical & Repair Services | PRO-SETUP',
      description: 'Specialized technical support and device repair services by PRO-SETUP.',
      keywords: 'technical services PRO-SETUP',
    },
  },
  academy: {
    path: '/academy',
    ar: {
      title: 'أكاديمية PRO-SETUP للتدريب التقني',
      description: 'برامج تدريبية عملية في البرمجة والشبكات وصيانة الهواتف الذكية في أكاديمية PRO-SETUP.',
      keywords: 'أكاديمية برو سيت اب, كورسات برمجة المحلة الكبرى',
    },
    en: {
      title: 'PRO-SETUP Technical Academy',
      description: 'Hands-on technical training programs in programming, networking, and device maintenance.',
      keywords: 'PRO-SETUP Academy, tech courses Egypt',
    },
  },
  'academy-courses': {
    path: '/academy/courses',
    ar: { title: 'دليل الدورات | أكاديمية PRO-SETUP', description: 'استكشف الدورات التدريبية في أكاديمية PRO-SETUP.', keywords: 'دورات PRO-SETUP' },
    en: { title: 'Course Catalog | PRO-SETUP Academy', description: 'Explore hands-on technical courses at PRO-SETUP Academy.', keywords: 'PRO-SETUP courses' },
  },
  'academy-course-detail': {
    path: '/academy/courses',
    ar: { title: 'تفاصيل الدورة | أكاديمية PRO-SETUP', description: 'تفاصيل المنهج التدريبي في أكاديمية PRO-SETUP.', keywords: 'تفاصيل دورة PRO-SETUP' },
    en: { title: 'Course Details | PRO-SETUP Academy', description: 'Curriculum and project details at PRO-SETUP Academy.', keywords: 'PRO-SETUP course details' },
  },
  'academy-paths': {
    path: '/academy/paths',
    ar: { title: 'المسارات المهنية | أكاديمية PRO-SETUP', description: 'مسارات تدريبية متسلسلة لسوق العمل في أكاديمية PRO-SETUP.', keywords: 'مسارات PRO-SETUP' },
    en: { title: 'Learning Paths | PRO-SETUP Academy', description: 'Structured career learning paths at PRO-SETUP Academy.', keywords: 'PRO-SETUP learning paths' },
  },
  'academy-about': {
    path: '/academy/about',
    ar: { title: 'عن الأكاديمية | PRO-SETUP', description: 'تعرف على فلسفة التدريب العملي في أكاديمية PRO-SETUP.', keywords: 'عن أكاديمية PRO-SETUP' },
    en: { title: 'About Academy | PRO-SETUP', description: 'Learn about hands-on training at PRO-SETUP Academy.', keywords: 'about PRO-SETUP academy' },
  },
  'academy-register': {
    path: '/academy/register',
    ar: { title: 'التسجيل في الأكاديمية | PRO-SETUP', description: 'سجل الآن في دورات أكاديمية PRO-SETUP.', keywords: 'تسجيل أكاديمية PRO-SETUP' },
    en: { title: 'Register | PRO-SETUP Academy', description: 'Register for upcoming cohorts at PRO-SETUP Academy.', keywords: 'register PRO-SETUP academy' },
  },
  'not-found': {
    path: '/404',
    ar: { title: 'الصفحة غير موجودة (404) | PRO-SETUP', description: 'الصفحة التي تبحث عنها غير موجودة. عُد إلى الصفحة الرئيسية لشركة PRO-SETUP.', keywords: '404 PRO-SETUP' },
    en: { title: 'Page Not Found (404) | PRO-SETUP', description: 'The page you are looking for could not be found. Return to PRO-SETUP homepage.', keywords: '404 PRO-SETUP' },
  },
};

function upsertMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function applyRouteSeo(
  page: ActivePage,
  lang: Language,
  overrides?: { title?: string; description?: string; path?: string; schema?: Record<string, unknown> }
) {
  const base = ROUTE_SEO[page] || ROUTE_SEO.home;
  const localized = base[lang];
  const title = overrides?.title || localized.title;
  const description = overrides?.description || localized.description;
  const path = overrides?.path || base.path;
  const canonicalUrl = `${SITE_URL}${path === '/' ? '/' : path}`;

  document.title = title;
  upsertMeta('meta[name="title"]', 'name', 'title', title);
  upsertMeta('meta[name="description"]', 'name', 'description', description);
  upsertMeta('meta[name="keywords"]', 'name', 'keywords', localized.keywords);
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
  upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  upsertMeta('meta[property="og:locale"]', 'property', 'og:locale', lang === 'ar' ? 'ar_EG' : 'en_US');
  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
  upsertMeta('meta[name="twitter:url"]', 'name', 'twitter:url', canonicalUrl);

  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = canonicalUrl;

  // Dynamic per-page JSON-LD (WebPage + BreadcrumbList + optional CreativeWork/Service)
  const dynamicScriptId = 'pro-setup-dynamic-jsonld';
  let scriptEl = document.getElementById(dynamicScriptId) as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = dynamicScriptId;
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }

  const breadcrumbs = [
    {
      '@type': 'ListItem',
      position: 1,
      name: lang === 'ar' ? 'الرئيسية' : 'Home',
      item: `${SITE_URL}/`,
    },
  ];
  if (path !== '/' && page !== 'not-found') {
    breadcrumbs.push({
      '@type': 'ListItem',
      position: 2,
      name: title.split('|')[0].trim(),
      item: canonicalUrl,
    });
  }

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: title,
      description,
      inLanguage: lang === 'ar' ? 'ar-EG' : 'en-US',
      isPartOf: { '@id': `${SITE_URL}/#website` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs,
    },
  ];

  if (overrides?.schema) {
    graph.push(overrides.schema);
  }

  scriptEl.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  });
}
