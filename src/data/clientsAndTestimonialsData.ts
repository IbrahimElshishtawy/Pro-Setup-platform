export interface ClientCaseEntry {
  id: string;
  nameAr: string;
  nameEn: string;
  sectorAr: string;
  sectorEn: string;
  summaryAr: string;
  summaryEn: string;
  projectSlug?: string;
  liveUrl?: string;
}

export const VERIFIED_CLIENTS: ClientCaseEntry[] = [
  {
    id: 'kitchen-pro',
    nameAr: 'Kitchen Pro',
    nameEn: 'Kitchen Pro',
    sectorAr: 'المطابخ العصرية والتشطيبات والنجارة المعمارية',
    sectorEn: 'Modern Kitchens & Interior Fittings',
    summaryAr:
      'تطوير الموقع الإلكتروني الرسمي لعرض المطابخ والشبابيك والأبواب والدريسنج ووحدات حوض الحمام بواجهة عصرية متجاوبة.',
    summaryEn:
      'Built the official responsive showcase website for modern kitchens, windows, doors, dressing rooms, and bathroom vanities.',
    projectSlug: 'kitchen-pro',
    liveUrl: 'https://kitchen-pro-eg.web.app/',
  },
  {
    id: 'the-decorist',
    nameAr: 'The Decorist',
    nameEn: 'The Decorist',
    sectorAr: 'الديكور والتصميم الداخلي',
    sectorEn: 'Interior Design & Decor',
    summaryAr:
      'شراكة عمل مع The Decorist في تقديم حلول رقمية وإعلانية تعكس الطابع البصري للعلامة التجارية.',
    summaryEn:
      'Client collaboration with The Decorist on digital and promotional solutions aligned with their interior design brand.',
  },
  {
    id: 'cobra',
    nameAr: 'Cobra (كوبرا للدعاية والإعلان)',
    nameEn: 'Cobra Advertising',
    sectorAr: 'الدعاية والإعلان واليافط والطباعة',
    sectorEn: 'Advertising, Signage & Printing',
    summaryAr:
      'بناء الموقع الإلكتروني الرسمي لشركة كوبرا لعرض خدمات تصميم وتنفيذ اليافط والبنارات والطباعة والتركيب.',
    summaryEn:
      'Developed the official business website for Cobra showcasing signage, banners, printing, and installation services.',
    projectSlug: 'cobra',
    liveUrl: 'https://cobra-a6508.web.app/',
  },
  {
    id: 'tosel-clinic',
    nameAr: 'عيادة تواصل (مركز توصل)',
    nameEn: 'Tawasol Clinic (TOSEL Center)',
    sectorAr: 'التخاطب وتأهيل وتنمية مهارات الأطفال',
    sectorEn: 'Speech Therapy & Child Rehabilitation',
    summaryAr:
      'تطوير الموقع الإلكتروني الرسمي لمركز توصل للتخاطب وتأهيل الأطفال بهوية دافئة ومريحة لأولياء الأمور.',
    summaryEn:
      'Delivered the official website for TOSEL speech therapy and child development center with a warm, parent-friendly UX.',
    projectSlug: 'tosel',
    liveUrl: 'https://tosel.web.app/',
  },
];

export interface TestimonialRecord {
  id: string;
  status: 'verified' | 'draft_pending_approval';
  clientNameAr: string;
  clientNameEn: string;
  roleAr: string;
  roleEn: string;
  quoteAr: string;
  quoteEn: string;
}

/**
 * IMPORTANT:
 * Do NOT publish fictional reviews as verified customer testimonials.
 * The entries below are clearly marked as DRAFT TEMPLATES for PRO-SETUP
 * to send to clients for their actual feedback and written approval.
 */
export const TESTIMONIAL_DRAFTS: TestimonialRecord[] = [
  {
    id: 'draft-kitchen-pro',
    status: 'draft_pending_approval',
    clientNameAr: 'Kitchen Pro',
    clientNameEn: 'Kitchen Pro',
    roleAr: 'نموذج مقترح للمراجعة والموافقة من العميل',
    roleEn: 'Draft Template — Pending Client Approval',
    quoteAr:
      '[مسودة مقترحة لإرسالها للعميل] سعدنا بالتعاون مع فريق PRO-SETUP في تطوير موقعنا الإلكتروني لعرض منتجات المطابخ والدريسنج والأبواب والشبابيك بشكل عصري وسهل التصفح لعملائنا.',
    quoteEn:
      '[Draft to send for client approval] We appreciated collaborating with PRO-SETUP to build our modern website showcasing our kitchens, dressing rooms, doors, and windows.',
  },
  {
    id: 'draft-cobra',
    status: 'draft_pending_approval',
    clientNameAr: 'Cobra للدعاية والإعلان',
    clientNameEn: 'Cobra Advertising',
    roleAr: 'نموذج مقترح للمراجعة والموافقة من العميل',
    roleEn: 'Draft Template — Pending Client Approval',
    quoteAr:
      '[مسودة مقترحة لإرسالها للعميل] ساعدنا فريق PRO-SETUP في إطلاق موقع إلكتروني احترافي يعكس جودة أعمالنا في اليافط والبنارات والطباعة ويسهل تواصل العملاء معنا.',
    quoteEn:
      '[Draft to send for client approval] PRO-SETUP helped us launch a clean business website that presents our signage, banner, and printing services clearly to new clients.',
  },
  {
    id: 'draft-tosel',
    status: 'draft_pending_approval',
    clientNameAr: 'عيادة تواصل (مركز توصل)',
    clientNameEn: 'TOSEL Center (Tawasol Clinic)',
    roleAr: 'نموذج مقترح للمراجعة والموافقة من العميل',
    roleEn: 'Draft Template — Pending Client Approval',
    quoteAr:
      '[مسودة مقترحة لإرسالها للعميل] تجربة تعاون مريحة مع PRO-SETUP في إنشاء موقع يعبر عن رسالة مركزنا في دعم الأطفال وأولياء الأمور بوضوح وبساطة.',
    quoteEn:
      '[Draft to send for client approval] A smooth collaboration with PRO-SETUP to create a clear, welcoming website reflecting our child development center’s mission.',
  },
];
