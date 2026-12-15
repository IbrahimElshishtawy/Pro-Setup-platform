export interface RealPortfolioProject {
  id: string;
  slug: string;
  liveUrl: string;
  nameAr: string;
  nameEn: string;
  taglineAr: string;
  taglineEn: string;
  industryAr: string;
  industryEn: string;
  category: 'web' | 'advertising' | 'healthcare' | 'interior';
  categoryLabelAr: string;
  categoryLabelEn: string;
  overviewAr: string;
  overviewEn: string;
  objectivesAr: string[];
  objectivesEn: string[];
  servicesDeliveredAr: string[];
  servicesDeliveredEn: string[];
  mainFeaturesAr: string[];
  mainFeaturesEn: string[];
  verifiedTechnologies: string[];
  brandPalette: {
    primary: string;
    secondary: string;
    accent: string;
  };
  /** Visual preview theme for rich cards & gallery */
  previewHighlightsAr: string[];
  previewHighlightsEn: string[];
}

export const REAL_PORTFOLIO_PROJECTS: RealPortfolioProject[] = [
  {
    id: 'aqar-el-masryeen',
    slug: 'aqar-el-masryeen',
    liveUrl: 'https://aqar-el-masryeen-web.web.app/',
    nameAr: 'إعمار المصريين للتسويق العقاري',
    nameEn: 'Aqar El Masryeen (Emaar El Masryeen)',
    taglineAr: 'منصة التسويق العقاري الفاخر والوحدات السكنية والتجارية والإدارية',
    taglineEn: 'Luxury Real Estate Marketing Platform for Residential, Commercial & Administrative Units',
    industryAr: 'التسويق العقاري والوحدات السكنية والتجارية',
    industryEn: 'Real Estate Marketing & Property Listings',
    category: 'web',
    categoryLabelAr: 'منصة عقارية وموقع ويب',
    categoryLabelEn: 'Real Estate Web Platform',
    overviewAr:
      'موقع إلكتروني متكامل لشركة إعمار المصريين للتسويق العقاري، مصمم بهوية بصرية فاخرة تجمع بين العاجي الدافئ والكحلي الداكن والذهبي لعرض الوحدات السكنية والتجارية والإدارية المتاحة للبيع وللإيجار بوضوح وسهولة تصفح.',
    overviewEn:
      'A full-featured real estate marketing website for Emaar El Masryeen, crafted with a luxury warm-ivory, deep-navy, and gold visual identity to showcase residential, commercial, and administrative properties for sale and rent.',
    objectivesAr: [
      'تقديم واجهة عقارية احترافية تعكس الثقة والفخامة في عرض الوحدات.',
      'تسهيل تصفح العقارات المصنفة بين وحدات للبيع ووحدات للإيجار.',
      'توفير تجربة مستخدم عربية RTL سريعة ومتجاوبة على الهاتف والكمبيوتر.',
    ],
    objectivesEn: [
      'Deliver a trustworthy, luxury real estate web presence for property buyers and investors.',
      'Organize listings cleanly across For Sale, For Rent, and All Properties views.',
      'Provide a fast, responsive Arabic RTL browsing experience across mobile and desktop.',
    ],
    servicesDeliveredAr: [
      'تصميم واجهة وتجربة المستخدم (UI/UX)',
      'تطوير موقع ويب عقاري متجاوب',
      'تهيئة الهوية البصرية الرقمية للعلامة',
      'النشر والاستضافة السحابية على Firebase Hosting',
    ],
    servicesDeliveredEn: [
      'UI/UX Design & Brand Alignment',
      'Responsive Real Estate Web Development',
      'Arabic RTL Typography & Accessibility',
      'Cloud Deployment on Firebase Hosting',
    ],
    mainFeaturesAr: [
      'صفحة رئيسية جذابة مع عرض لأبرز الوحدات العقارية',
      'أقسام مخصصة: العقارات، للبيع، للإيجار، خدماتنا، من نحن، وتواصل معنا',
      'تكامل مع Firebase Storage لعرض صور الوحدات بسرعة',
      'دعم إمكانية الوصول (Skip to content) وتصميم متجاوب بالكامل',
    ],
    mainFeaturesEn: [
      'Editorial hero section highlighting featured residential and commercial units',
      'Dedicated routes for Listings, For Sale, For Rent, Services, About, and Contact',
      'Firebase Storage integration for reliable property media delivery',
      'Accessible navigation and full mobile responsiveness',
    ],
    verifiedTechnologies: ['Next.js (App Router)', 'Tailwind CSS', 'Firebase Hosting', 'Firebase Storage'],
    brandPalette: {
      primary: '#071022',
      secondary: '#F9F7F2',
      accent: '#C6A769',
    },
    previewHighlightsAr: ['تصنيف العقارات (للبيع / للإيجار)', 'هوية بصرية فاخرة بالذهبي والكحلي', 'توافق كامل مع الجوال'],
    previewHighlightsEn: ['For Sale & For Rent Sections', 'Navy & Gold Luxury Identity', 'Mobile-First RTL Layout'],
  },
  {
    id: 'cobra',
    slug: 'cobra',
    liveUrl: 'https://cobra-a6508.web.app/',
    nameAr: 'كوبرا للدعاية والإعلان',
    nameEn: 'Cobra Advertising & Signage',
    taglineAr: 'حلول الدعاية والإعلان من تصميم اليافط والبنارات والطباعة حتى التنفيذ والتركيب',
    taglineEn: 'End-to-End Advertising, Signage, Banners, Printing & Installation Solutions',
    industryAr: 'الدعاية والإعلان والطباعة وتنفيذ اليافط',
    industryEn: 'Advertising, Signage, Printing & Installation',
    category: 'advertising',
    categoryLabelAr: 'موقع شركة دعاية وإعلان',
    categoryLabelEn: 'Advertising Company Website',
    overviewAr:
      'موقع إلكتروني احترافي لشركة كوبرا للدعاية والإعلان يعرض خدمات تصميم وتنفيذ اليافط والبنارات والطباعة والتركيب، مع معرض أعمال وتواصل مباشر لخدمة أصحاب المحلات والشركات.',
    overviewEn:
      'A business website for Cobra Advertising showcasing signage design, banners, commercial printing, fabrication, and on-site installation, paired with a work showcase and direct client inquiry flow.',
    objectivesAr: [
      'بناء حضور رقمي احترافي يعرض خدمات كوبرا في الدعاية والطباعة والتركيب.',
      'تسهيل استعراض الأعمال المنفذة أمام العملاء الجدد.',
      'توفير قنوات تواصل سريعة لطلب معاينات وعروض أسعار.',
    ],
    objectivesEn: [
      'Establish a strong digital presence for Cobra’s signage, banner, and printing services.',
      'Showcase completed advertising and installation work clearly to prospective clients.',
      'Enable fast direct contact for quotes and site measurements.',
    ],
    servicesDeliveredAr: [
      'تطوير موقع ويب تعريفي متكامل للشركة',
      'تصميم واجهات عرض الخدمات والأعمال',
      'تهيئة تجربة التصفح باللغة العربية (RTL)',
      'النشر والاستضافة السحابية على Firebase Hosting',
    ],
    servicesDeliveredEn: [
      'Business Website Development',
      'Service & Portfolio Presentation UI',
      'Arabic RTL Responsive Implementation',
      'Firebase Hosting Deployment',
    ],
    mainFeaturesAr: [
      'عرض واضح لخدمات تصميم اليافط، البنارات، الطباعة، والتنفيذ والتركيب',
      'معرض أعمال منظم يعكس جودة التنفيذ الميداني',
      'تواصل مباشر وسريع للعملاء من الهاتف والكمبيوتر',
      'أداء سريع بفضل معمارية Next.js الحديثة',
    ],
    mainFeaturesEn: [
      'Clear presentation of signage, banner design, printing, and installation services',
      'Organized showcase of completed commercial work',
      'Streamlined client inquiry flow on mobile and desktop',
      'Fast loading powered by modern Next.js architecture',
    ],
    verifiedTechnologies: ['Next.js (App Router)', 'Firebase Hosting'],
    brandPalette: {
      primary: '#0F172A',
      secondary: '#1E293B',
      accent: '#F59E0B',
    },
    previewHighlightsAr: ['عرض خدمات اليافط والبنارات والطباعة', 'معرض أعمال التنفيذ والتركيب', 'تواصل مباشر مع العملاء'],
    previewHighlightsEn: ['Signage & Banner Services', 'Fabrication & Installation Gallery', 'Direct Quote Contact'],
  },
  {
    id: 'tosel',
    slug: 'tosel',
    liveUrl: 'https://tosel.web.app/',
    nameAr: 'توصل — مركز التخاطب وتأهيل وتنمية الأطفال',
    nameEn: 'TOSEL — Speech Therapy & Child Development Center',
    taglineAr: 'بيئة آمنة وداعمة لدعم التواصل وتنمية مهارات الأطفال — From Heart to Heart',
    taglineEn: 'A Safe, Supportive Center for Speech Therapy & Child Skill Development — From Heart to Heart',
    industryAr: 'الرعاية الصحية والتخاطب وتأهيل وتنمية الأطفال',
    industryEn: 'Healthcare, Speech Therapy & Child Rehabilitation',
    category: 'healthcare',
    categoryLabelAr: 'موقع مركز طبي وتأهيلي',
    categoryLabelEn: 'Healthcare & Therapy Website',
    overviewAr:
      'موقع إلكتروني مخصص لمركز توصل (عيادة تواصل) للتخاطب وتأهيل وتنمية مهارات الأطفال، يقدّم رسالة المركز الإنسانية "From Heart to Heart" بأسلوب دافئ وواضح يطمئن أولياء الأمور ويساعدهم في التعرف على البرامج والتواصل بسهولة.',
    overviewEn:
      'A dedicated website for TOSEL Center (عيادة تواصل) specializing in speech therapy, child rehabilitation, and skill development — conveying its warm "From Heart to Heart" mission and helping parents explore programs and connect easily.',
    objectivesAr: [
      'تقديم هوية رقمية دافئة ومطمئنة تناسب أولياء الأمور وقطاع تأهيل الأطفال.',
      'توضيح خدمات التخاطب وتنمية المهارات بشكل مبسط وواضح.',
      'تسهيل الوصول إلى المركز وحجز الاستشارات عبر الهاتف.',
    ],
    objectivesEn: [
      'Create a warm, reassuring digital identity tailored to parents and child development care.',
      'Present speech therapy and rehabilitation programs clearly.',
      'Make inquiries and appointment booking effortless on mobile devices.',
    ],
    servicesDeliveredAr: [
      'تصميم واجهة مستخدم دافئة ومناسبة للقطاع الصحي والتربوي',
      'تطوير تطبيق ويب سريع ومتجاوب',
      'تنظيم المحتوى العربي RTL بوضوح وسهولة قراءة',
      'النشر والاستضافة على Firebase Hosting',
    ],
    servicesDeliveredEn: [
      'Healthcare-Oriented UI/UX Design',
      'Responsive Web Application Development',
      'Clear Arabic RTL Content Architecture',
      'Firebase Hosting Deployment',
    ],
    mainFeaturesAr: [
      'عرض تعريفي متكامل برسالة المركز وبرامج التخاطب وتنمية المهارات',
      'تصميم بصري مريح للعين ومناسب لتصفح أولياء الأمور',
      'أداء سريع وتجربة سلسة على مختلف مقاسات الشاشات',
      'قنوات تواصل واضحة للاستفسار والمتابعة',
    ],
    mainFeaturesEn: [
      'Clear overview of speech therapy and child development programs',
      'Calm, parent-friendly visual presentation',
      'Fast, responsive performance across mobile and desktop',
      'Accessible contact pathways for parent inquiries',
    ],
    verifiedTechnologies: ['React', 'Vite', 'Firebase Hosting'],
    brandPalette: {
      primary: '#0F2942',
      secondary: '#F0F9FF',
      accent: '#38BDF8',
    },
    previewHighlightsAr: ['رسالة إنسانية دافئة لأولياء الأمور', 'عرض برامج التخاطب وتنمية المهارات', 'تصفح سريع وسلس على الجوال'],
    previewHighlightsEn: ['Warm Parent-Focused Identity', 'Therapy & Skill Programs', 'Fast Mobile Experience'],
  },
  {
    id: 'kitchen-pro',
    slug: 'kitchen-pro',
    liveUrl: 'https://kitchen-pro-eg.web.app/',
    nameAr: 'Kitchen Pro — مطابخ وأبواب وشبابيك ودريسنج',
    nameEn: 'Kitchen Pro — Modern Kitchens, Doors, Windows & Dressing Rooms',
    taglineAr: 'تصميم وتنفيذ المطابخ والشبابيك والأبواب والدريسنج ووحدات حوض الحمام بضمان مدى الحياة وفقاً لشروط الشركة',
    taglineEn: 'Custom Modern Kitchens, Windows, Doors, Dressing Rooms & Bathroom Vanities',
    industryAr: 'المطابخ العصرية والتشطيبات والنجارة المعمارية',
    industryEn: 'Modern Kitchens, Interior Fittings & Architectural Joinery',
    category: 'interior',
    categoryLabelAr: 'موقع معرض منتجات وتصميم داخلي',
    categoryLabelEn: 'Interior & Kitchens Showcase',
    overviewAr:
      'موقع إلكتروني عصري لشركة Kitchen Pro يعرض حلول تصميم وتنفيذ المطابخ والشبابيك والأبواب والدريسنج ووحدات حوض الحمام بأسلوب يجمع بين الشكل العصري والاستغلال العملي للمساحة، مع إبراز خدمة ما بعد البيع والضمان.',
    overviewEn:
      'A modern showcase website for Kitchen Pro highlighting custom kitchens, windows, doors, dressing rooms, and bathroom vanity units — balancing contemporary aesthetics with practical space utilization and after-sales warranty support.',
    objectivesAr: [
      'إبراز تنوع منتجات Kitchen Pro من مطابخ ودريسنج وأبواب وشبابيك ووحدات حمام.',
      'عكس الجودة العصرية والاهتمام بالتفاصيل العملية وخدمة ما بعد البيع.',
      'تمكين العملاء من تصفح النماذج وطلب المعاينة بسهولة من الهاتف.',
    ],
    objectivesEn: [
      'Highlight Kitchen Pro’s full catalog: kitchens, dressing rooms, windows, doors, and bathroom vanities.',
      'Communicate modern craftsmanship, practical space planning, and after-sales service.',
      'Enable homeowners to browse designs and request consultations smoothly on mobile.',
    ],
    servicesDeliveredAr: [
      'تصميم واجهة عرض عصرية للمنتجات والخدمات',
      'تطوير موقع ويب سريع ومتجاوب مع الجوال',
      'تنظيم أقسام المنتجات والضمان وخدمة ما بعد البيع',
      'النشر والاستضافة على Firebase Hosting',
    ],
    servicesDeliveredEn: [
      'Modern Product Showcase UI/UX Design',
      'Responsive Web Development',
      'Structured Product & Warranty Presentation',
      'Firebase Hosting Deployment',
    ],
    mainFeaturesAr: [
      'استعراض شامل لأقسام المطابخ، الشبابيك، الأبواب، الدريسنج، ووحدات حوض الحمام',
      'إبراز مزايا الاستغلال العملي للمساحة وخدمة ما بعد البيع والضمان',
      'تصميم متجاوب سريع التحميل مناسب لتصفح العملاء في مصر',
      'دعوة واضحة للتواصل وطلب التصميم والمعاينة',
    ],
    mainFeaturesEn: [
      'Comprehensive showcase for kitchens, windows, doors, dressing rooms, and vanities',
      'Dedicated focus on practical space optimization and after-sales warranty',
      'Fast-loading responsive layout tailored for Egyptian homeowners',
      'Clear consultation and contact call-to-action',
    ],
    verifiedTechnologies: ['React', 'Vite', 'Firebase Hosting'],
    brandPalette: {
      primary: '#18181B',
      secondary: '#FAFAFA',
      accent: '#D97706',
    },
    previewHighlightsAr: ['مطابخ ودريسنج وأبواب وشبابيك', 'إبراز خدمة ما بعد البيع والضمان', 'تجربة تصفح عصرية وسريعة'],
    previewHighlightsEn: ['Kitchens, Dressing, Doors & Windows', 'After-Sales & Warranty Focus', 'Fast Modern Showcase'],
  },
];
