import React from 'react';
import { ArrowLeft, ArrowRight, Play, MapPin, CheckCircle2, Sparkles } from 'lucide-react';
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
    <section className="relative pt-14 pb-20 lg:pt-20 lg:pb-28 overflow-hidden">
      {/* Subtle architectural radial glow */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(0,102,255,0.22),transparent_70%)] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Primary Value Proposition */}
          <div className="lg:col-span-7 space-y-7 text-start">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-xs font-semibold text-cyan-300">
              <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>
                {t(
                  'المحلة الكبرى، الغربية، مصر • وكالة حلول رقمية ودعاية وإعلان',
                  'El Mahalla El Kubra, Gharbia, Egypt • Digital & Advertising Agency'
                )}
              </span>
            </div>

            <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.18] tracking-tight text-white">
              {t(
                'نحوّل علامتك التجارية إلى حضور رقمي وإعلاني لا يُنسى',
                'Turning Your Brand Into a High-Impact Digital & Advertising Presence'
              )}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              {t(
                'شركة PRO-SETUP (برو سيت اب) تجمع لك خدمات الدعاية والإعلان، الحملات الرقمية، الهوية البصرية، إنتاج ومونتاج الفيديو، تركيب كاميرات المراقبة، وتطوير المواقع والتطبيقات والبرمجيات المخصصة في شريك واحد موثوق.',
                'PRO-SETUP brings together advertising, digital campaigns, graphic design, commercial video production, CCTV surveillance systems, and web, mobile & custom software development in one dedicated Egyptian agency.'
              )}
            </p>

            {/* Key Verified Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {[
                {
                  ar: 'دعاية وإعلان وحملات تسويق رقمي',
                  en: 'Advertising & Digital Marketing Campaigns',
                },
                {
                  ar: 'تصوير احترافي ومونتاج فيديوهات إعلانية',
                  en: 'Commercial Video Production & Montage',
                },
                {
                  ar: 'تطوير مواقع ويب وتطبيقات وبرمجيات مخصصة',
                  en: 'Web, Mobile & Custom Software Development',
                },
                {
                  ar: 'توريد وتركيب كاميرات مراقبة وأنظمة أمنية',
                  en: 'CCTV Security Camera Installation',
                },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{isArabic ? item.ar : item.en}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Button variant="primary" size="lg" icon={ArrowDir} glow onClick={onOpenQuote}>
                {t('ابدأ مشروعك مع PRO-SETUP', 'Start Your Project')}
              </Button>
              <Button variant="glass" size="lg" onClick={onExplorePortfolio}>
                {t('تصفح مشاريعنا الحقيقية', 'Explore Live Projects')}
              </Button>
              <button
                onClick={onExploreVideo}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-bold text-slate-200 hover:text-cyan-300 transition-colors cursor-pointer"
              >
                <span className="w-9 h-9 rounded-full bg-white/[0.07] border border-white/15 flex items-center justify-center">
                  <Play className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                </span>
                <span>{t('شاهد معرض الفيديو', 'Watch Video Portfolio')}</span>
              </button>
            </div>
          </div>

          {/* Right Brand Showcase Card (LCP-safe, eager logo, no heavy blocking video) */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-gradient-to-b from-[#0C162B] to-[#050A18] border border-white/10 p-7 sm:p-8 shadow-2xl">
              <div className="flex items-center justify-between mb-6 pb-5 border-b border-white/[0.08]">
                <img
                  src={COMPANY_INFO.logoPath}
                  alt="PRO-SETUP Official Logo"
                  width={160}
                  height={64}
                  fetchPriority="high"
                  className="h-14 w-auto object-contain"
                />
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/25 text-xs font-bold text-cyan-300">
                  <Sparkles className="w-3.5 h-3.5" />
                  {t('وكالة متكاملة', 'Full-Service Agency')}
                </span>
              </div>

              <div className="space-y-4">
                <p className="text-sm text-slate-300 leading-relaxed">
                  {t(
                    'نخدم الشركات والمحلات والمشروعات في المحلة الكبرى، محافظة الغربية، وجميع أنحاء مصر بحلول عملية تجمع الإبداع التسويقي مع الهندسة البرمجية.',
                    'Serving businesses and brands in El Mahalla El Kubra, Gharbia, and across Egypt with practical solutions uniting marketing creativity and software engineering.'
                  )}
                </p>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07]">
                    <div className="text-2xl font-display font-black text-white">10</div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      {t('تخصصات وخدمات متكاملة', 'Integrated Services')}
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07]">
                    <div className="text-2xl font-display font-black text-cyan-400">4</div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      {t('مواقع عملاء منشورة مباشرة', 'Live Client Websites')}
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07]">
                    <div className="text-2xl font-display font-black text-white">15</div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      {t('فيديو وإعلان منشور', 'Published Video Reels')}
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07]">
                    <div className="text-2xl font-display font-black text-emerald-400">AR / EN</div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      {t('دعم ثنائي اللغة', 'Bilingual Delivery')}
                    </div>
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
