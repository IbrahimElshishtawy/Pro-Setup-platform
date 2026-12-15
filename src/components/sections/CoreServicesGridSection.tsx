import React from 'react';
import {
  Megaphone,
  TrendingUp,
  Palette,
  Video,
  Camera,
  Globe,
  Smartphone,
  Code2,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import { ActivePage } from '../../core/types/common';
import { useLanguage } from '../../core/i18n/LanguageContext';

interface CoreServicesGridSectionProps {
  onNavigate: (page: ActivePage) => void;
  onOpenQuote: (service?: string) => void;
}

const EDITORIAL_SERVICES = [
  {
    id: 'advertising',
    route: 'advertising' as ActivePage,
    icon: Megaphone,
    featured: true,
    accent: 'from-blue-600/20 to-cyan-500/5 border-blue-500/25',
    titleAr: 'الدعاية والإعلان والتسويق',
    titleEn: 'Advertising & Marketing',
    descAr:
      'بناء حملات دعائية وتسويقية متكاملة ترفع الوعي بعلامتك التجارية وتخاطب جمهورك في السوق المصري بوضوح واحترافية.',
    descEn:
      'Integrated advertising and marketing campaigns built to elevate brand awareness and reach Egyptian audiences effectively.',
  },
  {
    id: 'web-dev',
    route: 'software-technology' as ActivePage,
    icon: Globe,
    featured: true,
    accent: 'from-cyan-500/20 to-blue-600/5 border-cyan-400/25',
    titleAr: 'تصميم وتطوير المواقع',
    titleEn: 'Web Design & Development',
    descAr:
      'مواقع شركات ومتاجر ومنصات ويب سريعة ومتجاوبة ومهيأة لمحركات البحث (SEO) بهوية بصرية احترافية.',
    descEn:
      'Fast, mobile-first, SEO-ready business websites and web platforms engineered with modern architecture.',
  },
  {
    id: 'digital-marketing',
    route: 'digital-marketing' as ActivePage,
    icon: TrendingUp,
    featured: false,
    accent: 'from-white/[0.04] to-transparent border-white/10',
    titleAr: 'التسويق الرقمي',
    titleEn: 'Digital Marketing',
    descAr: 'إدارة حسابات التواصل الاجتماعي والحملات الممولة باستهداف دقيق لزيادة التفاعل والمبيعات.',
    descEn: 'Social media management and targeted paid campaigns designed for measurable growth.',
  },
  {
    id: 'design-branding',
    route: 'design-branding' as ActivePage,
    icon: Palette,
    featured: false,
    accent: 'from-white/[0.04] to-transparent border-white/10',
    titleAr: 'التصميم والجرافيك',
    titleEn: 'Graphic Design & Identity',
    descAr: 'تصميم الشعارات، الهويات البصرية الكاملة، وتصاميم السوشيال ميديا والمطبوعات.',
    descEn: 'Logos, visual identity systems, social media graphics, and commercial print assets.',
  },
  {
    id: 'video-production',
    route: 'photography-video' as ActivePage,
    icon: Video,
    featured: false,
    accent: 'from-white/[0.04] to-transparent border-white/10',
    titleAr: 'المونتاج وصناعة الفيديو',
    titleEn: 'Video Production & Montage',
    descAr: 'تصوير احترافي ومونتاج إعلاني للريلز وتيك توك والافتتاحات والبودكاست.',
    descEn: 'Commercial filming and sharp montage for Reels, TikTok, events, and podcasts.',
  },
  {
    id: 'cctv',
    route: 'security-surveillance' as ActivePage,
    icon: Camera,
    featured: false,
    accent: 'from-white/[0.04] to-transparent border-white/10',
    titleAr: 'كاميرات المراقبة',
    titleEn: 'CCTV Surveillance Systems',
    descAr: 'توريد وتركيب أنظمة كاميرات المراقبة للمحلات والشركات والمصانع والمنازل.',
    descEn: 'Supply and installation of CCTV security camera systems for businesses and properties.',
  },
  {
    id: 'mobile-apps',
    route: 'software-technology' as ActivePage,
    icon: Smartphone,
    featured: false,
    accent: 'from-white/[0.04] to-transparent border-white/10',
    titleAr: 'تطبيقات الموبايل',
    titleEn: 'Mobile Applications',
    descAr: 'تطوير تطبيقات Android وiOS بواجهات سلسة وأداء مستقر لخدمة عملائك.',
    descEn: 'Android and iOS mobile apps with clean interfaces and dependable performance.',
  },
  {
    id: 'custom-software',
    route: 'software-technology' as ActivePage,
    icon: Code2,
    featured: false,
    accent: 'from-white/[0.04] to-transparent border-white/10',
    titleAr: 'الحلول البرمجية',
    titleEn: 'Custom Software Solutions',
    descAr: 'أنظمة إدارية ولوحات تحكم مخصصة تناسب طبيعة عمل شركتك وتدير عملياتك بكفاءة.',
    descEn: 'Tailored management systems and dashboards built around your operational needs.',
  },
];

export const CoreServicesGridSection: React.FC<CoreServicesGridSectionProps> = ({
  onNavigate,
  onOpenQuote,
}) => {
  const { isArabic, t } = useLanguage();
  const ArrowDir = isArabic ? ArrowLeft : ArrowRight;

  return (
    <section id="core-services" className="py-20 lg:py-24 relative bg-[#020617] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 text-start">
          <div className="max-w-2xl space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-cyan-400 font-mono">
              {t('خدماتنا المتخصصة', 'OUR CAPABILITIES')}
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white">
              {t('حلول متكاملة مصممة لنمو مشروعك', 'Integrated Services Built for Growth')}
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md">
            {t(
              'نجمع الإبداع الإعلاني والإنتاج المرئي مع التطوير البرمجي وأنظمة المراقبة في منظومة عمل واحدة.',
              'Uniting creative advertising, video production, software engineering, and surveillance under one roof.'
            )}
          </p>
        </div>

        {/* Asymmetrical Editorial Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-5">
          {EDITORIAL_SERVICES.map((service) => {
            const Icon = service.icon;
            const title = isArabic ? service.titleAr : service.titleEn;
            const desc = isArabic ? service.descAr : service.descEn;

            return (
              <div
                key={service.id}
                className={`group rounded-2xl bg-gradient-to-br ${service.accent} bg-[#070F20] border p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 text-start ${
                  service.featured ? 'md:col-span-3 lg:col-span-6' : 'md:col-span-3 lg:col-span-4'
                }`}
              >
                <div className="space-y-4">
                  <div className="w-11 h-11 rounded-xl bg-blue-600/15 border border-blue-500/25 text-cyan-400 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className={`font-display font-bold text-white ${service.featured ? 'text-xl' : 'text-lg'}`}>
                    {title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{desc}</p>
                </div>

                <div className="pt-5 mt-5 border-t border-white/[0.07] flex items-center justify-between gap-3">
                  <button
                    onClick={() => onNavigate(service.route)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
                  >
                    <span>{t('استكشف الخدمة', 'Learn More')}</span>
                    <ArrowDir className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onOpenQuote(title)}
                    className="text-xs font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {t('اطلب عرض سعر', 'Get Quote')}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
