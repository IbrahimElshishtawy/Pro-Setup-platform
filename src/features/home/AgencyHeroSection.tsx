import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Play, ChevronDown, ExternalLink, Sparkles } from 'lucide-react';
import { COMPANY_INFO } from '../../core/config/constants';
import { useLanguage } from '../../core/i18n/LanguageContext';
import { Button } from '../../components/ui/Button';

interface AgencyHeroSectionProps {
  onExplorePortfolio: () => void;
  onExploreVideo: () => void;
  onOpenQuote: () => void;
}

const HERO_SCENES = [
  { id: 'studio-grid', labelAr: 'استوديو رقمي', labelEn: 'Digital Studio' },
  { id: 'cinematic-backdrop', labelAr: 'خلفية سينمائية', labelEn: 'Cinematic Lens' },
  { id: 'aurora-mesh', labelAr: 'طيف تقني', labelEn: 'Tech Aurora' },
] as const;

export const AgencyHeroSection: React.FC<AgencyHeroSectionProps> = ({
  onExplorePortfolio,
  onExploreVideo,
  onOpenQuote,
}) => {
  const { isArabic, t } = useLanguage();
  const [activeScene, setActiveScene] = useState<number>(0);
  const ArrowDir = isArabic ? ArrowLeft : ArrowRight;

  // Smoothly cycle through the 3 varied hero backgrounds (respects reduced motion)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const interval = setInterval(() => {
      setActiveScene((prev) => (prev + 1) % HERO_SCENES.length);
    }, 6500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative pt-10 pb-16 lg:pt-14 lg:pb-24 overflow-hidden">
      {/* === LAYERED MULTI-SCENE HERO BACKGROUNDS === */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
        {/* Scene 0: Deep Architectural Studio Grid + Electric Light Beams */}
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            activeScene === 0 ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'radial-gradient(ellipse 75% 55% at 20% 15%, rgba(0, 102, 255, 0.28), transparent 60%), radial-gradient(ellipse 60% 50% at 85% 80%, rgba(0, 210, 255, 0.2), transparent 60%), linear-gradient(180deg, #03091A 0%, #020617 100%)',
          }}
        >
          <div
            className="absolute inset-0 opacity-[0.16]"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(56,189,248,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.22) 1px, transparent 1px)',
              backgroundSize: '56px 56px',
              maskImage: 'radial-gradient(ellipse 80% 70% at 50% 35%, black 30%, transparent 85%)',
              WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 35%, black 30%, transparent 85%)',
            }}
          />
          <div className="absolute -top-24 start-1/4 w-[480px] h-[480px] rounded-full bg-blue-600/20 blur-[120px]" />
        </div>

        {/* Scene 1: Real Cinematic Studio Backdrop with Editorial Vignette */}
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            activeScene === 1 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src="/images/ps_hero_backdrop.jpg"
            alt=""
            loading="lazy"
            className="w-full h-full object-cover object-center scale-105 opacity-35 mix-blend-luminosity"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 75% 25%, rgba(0, 210, 255, 0.22), transparent 55%), linear-gradient(180deg, rgba(2,6,23,0.72) 0%, rgba(2,6,23,0.88) 65%, #020617 100%)',
            }}
          />
        </div>

        {/* Scene 2: Cinematic Aurora Mesh + Dot Matrix Topography */}
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            activeScene === 2 ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'radial-gradient(ellipse 70% 50% at 80% 15%, rgba(14, 165, 233, 0.28), transparent 60%), radial-gradient(ellipse 65% 55% at 15% 85%, rgba(37, 99, 235, 0.26), transparent 60%), radial-gradient(ellipse 45% 40% at 50% 45%, rgba(16, 185, 129, 0.12), transparent 65%), #020617',
          }}
        >
          <div
            className="absolute inset-0 opacity-[0.22]"
            style={{
              backgroundImage: 'radial-gradient(rgba(148, 163, 184, 0.45) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
              maskImage: 'radial-gradient(ellipse 75% 65% at 50% 40%, black 25%, transparent 85%)',
              WebkitMaskImage: 'radial-gradient(ellipse 75% 65% at 50% 40%, black 25%, transparent 85%)',
            }}
          />
        </div>

        {/* Bottom seamless fade into page canvas */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#020617] to-transparent" />
      </div>

      {/* === FOREGROUND HERO CONTENT === */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Copy & CTAs */}
          <div className="lg:col-span-6 space-y-7 text-start">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#070F20]/90 backdrop-blur-md border border-white/10 text-xs font-bold text-cyan-300">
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

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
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
                className="inline-flex items-center gap-2 px-3 py-2 text-sm font-bold text-slate-200 hover:text-cyan-300 transition-colors cursor-pointer"
              >
                <span className="w-8 h-8 rounded-full bg-white/[0.08] border border-white/15 flex items-center justify-center">
                  <Play className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400" />
                </span>
                <span>{t('شاهد الريلز', 'Watch Reels')}</span>
              </button>
            </div>

            {/* Compact Service Indicators */}
            <div className="pt-4 border-t border-white/[0.1] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-300">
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

          {/* Layered Editorial Visual Collage */}
          <div className="lg:col-span-6">
            <div className="relative grid grid-cols-12 gap-4 items-end">
              {/* Main Large Live Work Card */}
              <div className="col-span-12 sm:col-span-8 rounded-2xl overflow-hidden bg-[#070F20]/90 backdrop-blur-md border border-white/15 shadow-2xl">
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
                <div className="flex-1 rounded-2xl bg-[#070F20]/90 backdrop-blur-md border border-white/15 p-4 flex flex-col justify-between gap-3">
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

                <div className="flex-1 rounded-2xl overflow-hidden bg-[#070F20]/90 backdrop-blur-md border border-white/15">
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

        {/* Bottom Bar: Interactive Scene Switcher + Scroll Indicator */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="inline-flex items-center gap-1.5 p-1 rounded-full bg-[#070F20]/80 border border-white/10 backdrop-blur-md">
            {HERO_SCENES.map((scene, idx) => (
              <button
                key={scene.id}
                onClick={() => setActiveScene(idx)}
                className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                  activeScene === idx
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {isArabic ? scene.labelAr : scene.labelEn}
              </button>
            ))}
          </div>

          <a
            href="#editorial-intro"
            className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-400 hover:text-cyan-400 transition-colors"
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
