import React from 'react';
import { ShieldCheck, Camera, Server, Smartphone, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../core/i18n/LanguageContext';

interface SecurityShowcaseSectionProps {
  onOpenQuote: (service: string) => void;
  onExploreSecurity: () => void;
}

export const SecurityShowcaseSection: React.FC<SecurityShowcaseSectionProps> = ({
  onOpenQuote,
  onExploreSecurity,
}) => {
  const { isArabic, t } = useLanguage();
  const ArrowDir = isArabic ? ArrowLeft : ArrowRight;

  const features = [
    {
      icon: Camera,
      ar: 'توريد وتركيب كاميرات المراقبة الداخلية والخارجية للمحلات والشركات والمصانع والمنازل.',
      en: 'Supply and installation of indoor and outdoor surveillance cameras for shops, offices, factories, and homes.',
    },
    {
      icon: Server,
      ar: 'تمديد وتنظيم شبكات التسجيل والتخزين وضبط زوايا التغطية لتقليل النقاط العمياء.',
      en: 'Structured cabling, recorder configuration, and coverage planning to minimize blind spots.',
    },
    {
      icon: Smartphone,
      ar: 'ربط أنظمة المراقبة بالهاتف لمتابعة موقعك ومنشأتك بسهولة في أي وقت.',
      en: 'Mobile monitoring setup so you can check on your premises conveniently at any time.',
    },
  ];

  return (
    <section id="security-showcase" className="py-20 lg:py-24 relative bg-[#060D1E] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#09152E] via-[#060E1F] to-[#030712] border border-cyan-500/20 p-7 sm:p-10 lg:p-12 overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center text-start">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/25 text-xs font-bold text-cyan-300">
                <ShieldCheck className="w-3.5 h-3.5" />
                {t('الأنظمة الأمنية وكاميرات المراقبة', 'Security & Surveillance Systems')}
              </span>

              <h2 className="font-display font-black text-3xl sm:text-4xl text-white leading-tight">
                {t(
                  'توريد وتركيب كاميرات المراقبة باحترافية في المحلة الكبرى والغربية',
                  'Professional CCTV & Security Camera Installation in El Mahalla & Gharbia'
                )}
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {t(
                  'نجهز منشأتك التجارية أو الصناعية أو السكنية بأنظمة مراقبة موثوقة مع معاينة ميدانية، تركيب منظم، وضبط كامل للمتابعة عبر الهاتف.',
                  'We equip commercial, industrial, and residential sites with dependable surveillance systems — from site inspection and clean cabling to mobile viewing setup.'
                )}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => onOpenQuote(t('تركيب كاميرات المراقبة', 'CCTV Surveillance Installation'))}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold transition-colors cursor-pointer"
                >
                  <span>{t('اطلب معاينة وتركيب', 'Request Site Inspection')}</span>
                  <ArrowDir className="w-4 h-4" />
                </button>
                <button
                  onClick={onExploreSecurity}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 text-slate-200 text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>{t('تفاصيل الخدمة الأمنية', 'Service Details')}</span>
                </button>
              </div>
            </div>

            {/* Right Technical Capabilities Stack */}
            <div className="lg:col-span-6 space-y-4">
              {features.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-[#040A18]/90 border border-white/10 flex items-start gap-4"
                  >
                    <div className="w-11 h-11 rounded-xl bg-cyan-500/15 border border-cyan-400/25 text-cyan-400 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <p className="text-sm text-slate-200 leading-relaxed">
                      {isArabic ? item.ar : item.en}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
