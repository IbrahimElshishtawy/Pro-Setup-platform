import React from 'react';
import { ArrowLeft, ArrowRight, Play, ExternalLink, Sparkles } from 'lucide-react';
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
  const { t } = useLanguage();
  const ArrowDir = t('ar', 'en') === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section className="relative bg-[#020617] pt-10 pb-20 lg:pt-16 lg:pb-24 border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Copy & CTAs */}
          <div className="lg:col-span-6 space-y-7 text-start">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A1326] border border-cyan-400/25 text-xs font-bold text-cyan-300">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>
                {t(
                  'PRO-SETUP • وكالة الحلول الرقمية والدعاية والإعلان',
                  'PRO-SETUP • Digital Solutions & Advertising Agency'
                )}
              </span>
            </div>

            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.15] tracking-tight text-white">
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

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Button variant="primary" size="lg" icon={ArrowDir} glow onClick={onExplorePortfolio}>
                {t('استكشف أعمالنا', 'Explore Our Work')}
              </Button>
              <Button variant="glass" size="lg" onClick={onOpenQuote}>
                {t('ابدأ مشروعك', 'Start Your Project')}
              </Button>
              <button
                onClick={onExploreVideo}
                className="inline-flex items-center gap-2 px-3 py-2 text-sm font-bold text-slate-200 hover:text-cyan-300 transition-colors cursor-pointer"
              >
                <span className="w-8 h-8 rounded-full bg-[#0A1326] border border-white/15 flex items-center justify-center">
                  <Play className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400" />
                </span>
                <span>{t('شاهد الريلز', 'Watch Reels')}</span>
              </button>
            </div>

            {/* Service Indicators */}
            <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-400">
              <span>{t('الدعاية والإعلان', 'Advertising')}</span>
              <span className="text-cyan-400">•</span>
              <span>{t('الهوية البصرية', 'Branding')}</span>
              <span className="text-cyan-400">•</span>
              <span>{t('إنتاج الفيديو', 'Video Production')}</span>
              <span className="text-cyan-400">•</span>
              <span>{t('المواقع والتطبيقات', 'Web & Mobile')}</span>
              <span className="text-cyan-400">•</span>
              <span>{t('كاميرات المراقبة', 'CCTV Systems')}</span>
            </div>
          </div>

          {/* Hero Visual Showcase: Kitchen Pro & Cobra (with Real Logos & Imagery) */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
              {/* Featured Card 1: Kitchen Pro */}
              <div className="sm:col-span-7 rounded-2xl overflow-hidden bg-[#081124] border border-white/10 shadow-xl flex flex-col justify-between">
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#0F172A]">
                  <img
                    src="https://kitchen-pro-eg.web.app/images/project-steel-kitchen.jpg"
                    alt="Kitchen Pro"
                    width={640}
                    height={440}
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#081124] via-transparent to-transparent" />
                  <div className="absolute top-3 start-3 w-11 h-11 rounded-xl bg-white p-1.5 shadow-md flex items-center justify-center">
                    <img
                      src="https://kitchen-pro-eg.web.app/images/logo.png"
                      alt="Kitchen Pro Logo"
                      width={36}
                      height={36}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
                <div className="p-4 flex items-center justify-between gap-2 text-start">
                  <div>
                    <div className="font-display font-bold text-base text-white">Kitchen Pro</div>
                    <div className="text-xs text-slate-400">
                      {t('مطابخ عصرية ودريسنج وأبواب', 'Modern Kitchens & Interiors')}
                    </div>
                  </div>
                  <a
                    href="https://kitchen-pro-eg.web.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Kitchen Pro"
                    className="p-2 rounded-lg bg-white/[0.06] hover:bg-blue-600 text-slate-200 hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Right Column: PRO-SETUP Brand Card + Cobra Card */}
              <div className="sm:col-span-5 flex flex-col gap-4">
                <div className="rounded-2xl bg-[#081124] border border-white/10 p-4 flex items-center justify-between gap-3">
                  <img
                    src={COMPANY_INFO.logoPath}
                    alt="PRO-SETUP"
                    width={100}
                    height={40}
                    fetchPriority="high"
                    className="h-10 w-auto object-contain"
                  />
                  <div className="text-end">
                    <div className="text-xs font-bold text-cyan-400">PRO-SETUP</div>
                    <div className="text-[11px] text-slate-400">
                      {t('المحلة الكبرى، مصر', 'El Mahalla, Egypt')}
                    </div>
                  </div>
                </div>

                {/* Featured Card 2: Cobra */}
                <div className="rounded-2xl overflow-hidden bg-[#081124] border border-white/10 shadow-xl flex-1 flex flex-col justify-between">
                  <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#0F172A]">
                    <img
                      src="https://cobra-a6508.web.app/images/image-828.webp"
                      alt="Cobra Advertising"
                      width={440}
                      height={300}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#081124] via-transparent to-transparent" />
                    <div className="absolute top-3 start-3 w-10 h-10 rounded-xl bg-[#020617]/90 border border-white/15 p-1.5 shadow-md flex items-center justify-center">
                      <img
                        src="https://cobra-a6508.web.app/images/logo-mark-320.webp"
                        alt="Cobra Logo"
                        width={32}
                        height={32}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                  <div className="p-3.5 flex items-center justify-between gap-2 text-start">
                    <div>
                      <div className="font-display font-bold text-sm text-white">
                        {t('كوبرا للدعاية والإعلان', 'Cobra Advertising')}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {t('يافط وبنارات وطباعة', 'Signage & Printing')}
                      </div>
                    </div>
                    <a
                      href="https://cobra-a6508.web.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Cobra Advertising"
                      className="p-2 rounded-lg bg-white/[0.06] hover:bg-blue-600 text-slate-200 hover:text-white transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
