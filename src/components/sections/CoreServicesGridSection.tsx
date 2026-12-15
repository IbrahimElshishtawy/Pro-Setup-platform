import React from 'react';
import {
  Megaphone,
  TrendingUp,
  Palette,
  Scissors,
  Video,
  Camera,
  Globe,
  Smartphone,
  Code2,
  Briefcase,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import { COMPANY_INFO } from '../../core/config/constants';
import { ActivePage } from '../../core/types/common';
import { useLanguage } from '../../core/i18n/LanguageContext';

interface CoreServicesGridSectionProps {
  onNavigate: (page: ActivePage) => void;
  onOpenQuote: (service?: string) => void;
}

const SERVICE_ICONS = [
  Megaphone,
  TrendingUp,
  Palette,
  Scissors,
  Video,
  Camera,
  Globe,
  Smartphone,
  Code2,
  Briefcase,
];

export const CoreServicesGridSection: React.FC<CoreServicesGridSectionProps> = ({
  onNavigate,
  onOpenQuote,
}) => {
  const { isArabic, t } = useLanguage();
  const ArrowDir = isArabic ? ArrowLeft : ArrowRight;

  return (
    <section id="core-services" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12 space-y-3 text-start">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-cyan-400 font-mono">
            {t('منظومة خدمات PRO-SETUP', 'PRO-SETUP CORE CAPABILITIES')}
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white">
            {t('حلول متكاملة للدعاية والإعلان والبرمجيات والأمن', 'Integrated Advertising, Software & Security Services')}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {t(
              'نقدم 10 خدمات رئيسية مترابطة تساعد الشركات والمحلات والمشروعات في المحلة الكبرى والغربية ومصر على النمو بثبات.',
              'Ten integrated services helping businesses in El Mahalla El Kubra, Gharbia, and across Egypt grow with one reliable partner.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {COMPANY_INFO.coreServicesList.map((service, index) => {
            const Icon = SERVICE_ICONS[index % SERVICE_ICONS.length];
            const title = isArabic ? service.titleAr : service.titleEn;
            const desc = isArabic ? service.descAr : service.descEn;

            return (
              <div
                key={service.id}
                className="group p-5 rounded-2xl bg-[#081021]/85 border border-white/[0.08] hover:border-cyan-400/40 transition-all duration-300 flex flex-col justify-between text-start"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/15 border border-blue-500/25 text-cyan-400 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-white leading-snug">{title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
                </div>

                <div className="pt-4 mt-4 border-t border-white/[0.06] flex items-center justify-between gap-2">
                  <button
                    onClick={() => onNavigate(service.route as ActivePage)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-cyan-400 hover:text-cyan-300 cursor-pointer"
                  >
                    <span>{t('التفاصيل', 'Details')}</span>
                    <ArrowDir className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onOpenQuote(title)}
                    className="text-[11px] font-semibold text-slate-400 hover:text-white cursor-pointer"
                  >
                    {t('اطلب الخدمة', 'Inquire')}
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
