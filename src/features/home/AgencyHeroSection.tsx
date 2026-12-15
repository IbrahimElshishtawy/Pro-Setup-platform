import React from 'react';
import { ArrowLeft, ArrowRight, Play, ChevronDown, ExternalLink, Sparkles } from 'lucide-react';
import { COMPANY_INFO } from '../../core/config/constants';
import { useLanguage } from '../../core/i18n/LanguageContext';
import { Button } from '../../components/ui/Button';

interface AgencyHeroSectionProps {
  onExplorePortfolio: () => void;
  onExploreVideo: () => void;
  onOpenQuote: () => void;
}

export const AgencyHeroSection: React.FC<AgencyHeroSectionProps> = ({
  onExplorePortfolio,
  onExploreVideo,
  onOpenQuote,
}) => {
  const { isArabic, t } = useLanguage();
  const ArrowDir = isArabic ? ArrowLeft : ArrowRight;

  return (
    <section className="relative pt-10 pb-16 lg:pt-14 lg:pb-24 overflow-hidden">
      {/* Subtle cinematic ambient lighting */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(0,102,255,0.24),transparent_70%)] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Copy & CTAs */}
          <div className="lg:col-span-6 space-y-7 text-start">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#070F20] border border-white/10 text-xs font-bold text-cyan-300">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>
                {t(
                  'PRO-SETUP • وكالة الحلول الرقمية والدعاية والإعلان',
                  'PRO-SETUP • Digital Solutions & Advertising Agency'
                )}
              </span>
            </div>

            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-[3.6rem] leading-[1.14] tracking-tight text-white">
              {t(
                'نصنع حضورًا يليق بطموح علامتك التجارية',
                'Crafting a Presence Worthy of Your Brand’s Ambition'
              )}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              {t(
                'من صناعة المحتوى والإعلانات إلى البرمجة والحلول الرقمية، نحول أفكارك إلى تجارب حقيقية تساعد مشروعك على النمو.',
                'From content creation and advertising to software and digital solutions, we turn your ideas into real experiences that help your business grow.'
              )}
            </p>

            {/* Two Prominent CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Button variant="primary" size="lg" icon={ArrowDir} glow onClick={onExplorePortfolio}>
                {t('استكشف أعمالنا', 'Explore Our Work')}
              </Button>
              <Button variant="glass" size="lg" onClick={onOpenQuote}>
                {t('ابدأ مشروعك', 'Start Your Project')}
              </Button>
              <button
                onClick={onExploreVideo}
                className="inline-flex items-center gap-2 px-3 py-2 text-sm font-bold text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer"
              >
                <span className="w-8 h-8 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center">
                  <Play className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400" />
                </span>
                <span>{t('شاهد الريلز', 'Watch Reels')}</span>
              </button>
            </div>

            {/* Compact Service Indicators */}
            <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-400">
              <span>{t('الدعاية والإعلان', 'Advertising')}</span>
              <span className="text-cyan-500">•</span>
              <span>{t('الهوية البصرية', 'Branding')}</span>
              <span className="text-cyan-500">•</span>
              <span>{t('إنتاج الفيديو', 'Video Production')}</span>
              <span className="text-cyan-500">•</span>
              <span>{t('المواقع والتطبيقات', 'Web & Mobile')}</span>
              <span className="text-cyan-500">•</span>
              <span>{t('كاميرات المراقبة', 'CCTV Systems')}</span>
            </div>
          </div>

          {/* Layered Editorial Visual Collage */}
          <div className="lg:col-span-6">
            <div className="relative grid grid-cols-12 gap-4 items-end">
              {/* Main Large Live Work Card */}
              <div className="col-span-12 sm:col-span-8 rounded-2xl overflow-hidden bg-[#070F20] border border-white/10 shadow-2xl">
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#071022]">
                  <img
                    src="https://aqar-el-masryeen-web.web.app/assets/image/Elmasryeen.jpeg"
                    alt={t('مشروع إعمار المصريين', 'Aqar El Masryeen Project')}
                    width={720}
                    height={495}
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/20 to-transparent" />
                  <div className="absolute bottom-3.5 inset-x-4 flex items-end justify-between gap-2 text-start">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-amber-300 block">
                        01 / {t('منصة عقارية منشورة', 'Live Real Estate Platform')}
                      </span>
                      <span className="font-display font-bold text-base text-white">
                        {t('إعمار المصريين', 'Aqar El Masryeen')}
                      </span>
                    </div>
                    <a
                      href="https://aqar-el-masryeen-web.web.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Aqar El Masryeen"
                      className="p-2 rounded-lg bg-white/10 hover:bg-blue-600 text-white backdrop-blur-md transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Supporting Layered Stack */}
              <div className="col-span-12 sm:col-span-4 flex sm:flex-col gap-4">
                <div className="flex-1 rounded-2xl bg-[#070F20] border border-white/10 p-4 flex flex-col justify-between gap-3">
                  <img
                    src={COMPANY_INFO.logoPath}
                    alt="PRO-SETUP"
                    width={110}
                    height={44}
                    fetchPriority="high"
                    className="h-10 w-auto object-contain self-start"
                  />
                  <div className="text-start">
                    <div className="text-[11px] font-bold text-white">
                      {t('المحلة الكبرى، الغربية', 'El Mahalla El Kubra')}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      {t('حلول متكاملة للشركات', 'Integrated Agency')}
                    </div>
                  </div>
                </div>

                <div className="flex-1 rounded-2xl overflow-hidden bg-[#070F20] border border-white/10">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0F172A]">
                    <img
                      src="https://cobra-a6508.web.app/images/image-828.webp"
                      alt={t('مشروع كوبرا للدعاية والإعلان', 'Cobra Advertising Project')}
                      width={360}
                      height={270}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent" />
                    <div className="absolute bottom-2 inset-x-3 text-start">
                      <span className="font-display font-bold text-xs text-white block truncate">
                        {t('كوبرا للدعاية والإعلان', 'Cobra Advertising')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll-Down Indicator */}
        <div className="mt-14 hidden sm:flex justify-center">
          <a
            href="#editorial-intro"
            className="inline-flex flex-col items-center gap-1 text-[11px] font-mono text-slate-500 hover:text-cyan-400 transition-colors"
            aria-label={t('انتقل للأسفل', 'Scroll down')}
          >
            <span>{t('اكتشف المزيد', 'Scroll')}</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
};
