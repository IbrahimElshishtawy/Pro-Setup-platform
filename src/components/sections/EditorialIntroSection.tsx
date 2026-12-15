import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../../core/config/constants';
import { useLanguage } from '../../core/i18n/LanguageContext';

interface EditorialIntroSectionProps {
  onLearnMore: () => void;
}

export const EditorialIntroSection: React.FC<EditorialIntroSectionProps> = ({ onLearnMore }) => {
  const { isArabic, t } = useLanguage();
  const ArrowDir = isArabic ? ArrowLeft : ArrowRight;

  return (
    <section id="editorial-intro" className="py-20 lg:py-28 bg-[#060D1E] border-t border-white/[0.08] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-start">
          {/* Large Editorial Statement */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-400 block">
              {t('من نحن — PRO-SETUP', 'WHO WE ARE — PRO-SETUP')}
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.2] text-white">
              {t(
                'شريك تنفيذي واحد يجمع بين الإبداع الإعلاني والقوة التقنية لبناء حضور رقمي متكامل.',
                'One accountable partner uniting creative advertising and modern engineering to build a complete digital presence.'
              )}
            </h2>
            <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
              {isArabic ? COMPANY_INFO.detailedDescription : COMPANY_INFO.detailedDescriptionEn}
            </p>
            <button
              onClick={onLearnMore}
              className="inline-flex items-center gap-2 text-sm font-bold text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer pt-1"
            >
              <span>{t('تعرف أكثر على PRO-SETUP', 'Read Our Full Story')}</span>
              <ArrowDir className="w-4 h-4" />
            </button>
          </div>

          {/* Right Capabilities & Brand Composition */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#070F20] border border-white/10 p-7 sm:p-8 space-y-6">
              <div className="flex items-center justify-between pb-5 border-b border-white/[0.08]">
                <img
                  src={COMPANY_INFO.logoPath}
                  alt="PRO-SETUP"
                  width={120}
                  height={48}
                  loading="lazy"
                  className="h-10 w-auto object-contain"
                />
                <span className="text-xs font-mono text-slate-400">
                  {t('المحلة الكبرى • مصر', 'El Mahalla • Egypt')}
                </span>
              </div>

              <ul className="space-y-4">
                {COMPANY_INFO.pillars.map((pillar, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                    <div>
                      <div className="font-display font-bold text-sm text-white">
                        {isArabic ? pillar.title : pillar.titleEn}
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed mt-0.5">
                        {isArabic ? pillar.desc : pillar.descEn}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
