import React, { useState } from 'react';
import { ExternalLink, ArrowLeft, ArrowRight, Globe, Layers, CheckCircle2 } from 'lucide-react';
import { REAL_PORTFOLIO_PROJECTS, RealPortfolioProject } from '../../data/realProjects';
import { useLanguage } from '../../core/i18n/LanguageContext';

interface RealPortfolioShowcaseProps {
  onOpenProject: (slug: string) => void;
  onViewAll?: () => void;
  compact?: boolean;
}

const VERIFIED_PROJECT_IMAGES: Record<string, string> = {
  'aqar-el-masryeen': 'https://aqar-el-masryeen-web.web.app/assets/image/Elmasryeen.jpeg',
  cobra: 'https://cobra-a6508.web.app/images/image-828.webp',
  'kitchen-pro': 'https://kitchen-pro-eg.web.app/images/project-steel-kitchen.jpg',
};

const VERIFIED_PROJECT_LOGOS: Record<string, { url: string; bg: string }> = {
  cobra: { url: 'https://cobra-a6508.web.app/images/logo-mark-320.webp', bg: 'bg-[#020617]' },
  tosel: { url: 'https://tosel.web.app/favicon.svg', bg: 'bg-white' },
  'kitchen-pro': { url: 'https://kitchen-pro-eg.web.app/images/logo.png', bg: 'bg-white' },
};

export const RealPortfolioShowcase: React.FC<RealPortfolioShowcaseProps> = ({
  onOpenProject,
  onViewAll,
  compact = false,
}) => {
  const { isArabic, t } = useLanguage();
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const ArrowDir = isArabic ? ArrowLeft : ArrowRight;

  return (
    <section id="real-portfolio" className="py-20 lg:py-28 relative bg-[#060D1E] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 text-start">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/25 text-xs font-bold text-cyan-300">
              <Globe className="w-3.5 h-3.5" />
              {t('مشاريع حقيقية منشورة', 'Featured Live Work')}
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white">
              {t('أعمال مختارة تتحدث عن نفسها', 'Selected Work That Speaks for Itself')}
            </h2>
          </div>

          {compact && onViewAll && (
            <button
              onClick={onViewAll}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-sm font-bold text-white transition-colors self-start md:self-auto cursor-pointer"
            >
              <span>{t('عرض كل المشاريع', 'View All Projects')}</span>
              <ArrowDir className="w-4 h-4 text-cyan-400" />
            </button>
          )}
        </div>

        {/* Alternating Asymmetrical Editorial Rows */}
        <div className="space-y-12 lg:space-y-16">
          {REAL_PORTFOLIO_PROJECTS.map((project: RealPortfolioProject, index: number) => {
            const realImg = VERIFIED_PROJECT_IMAGES[project.slug];
            const showRealImg = Boolean(realImg) && !failedImages[project.slug];
            const isReversed = index % 2 === 1;
            const num = String(index + 1).padStart(2, '0');

            return (
              <article
                key={project.id}
                className={`group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center rounded-3xl bg-[#070F20]/80 border border-white/[0.08] hover:border-cyan-400/35 p-5 sm:p-7 lg:p-8 transition-all duration-300`}
              >
                {/* Visual Column */}
                <div
                  className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/10 bg-[#040916] shadow-2xl">
                    {showRealImg ? (
                      <>
                        <img
                          src={realImg}
                          alt={isArabic ? project.nameAr : project.nameEn}
                          width={840}
                          height={525}
                          loading="lazy"
                          onError={() => setFailedImages((prev) => ({ ...prev, [project.slug]: true }))}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#020617]/75 via-transparent to-transparent" />
                      </>
                    ) : (
                      <div
                        className="w-full h-full p-6 sm:p-8 flex flex-col justify-between transition-transform duration-500 group-hover:scale-[1.02]"
                        style={{
                          background: `radial-gradient(circle at 80% 20%, ${project.brandPalette.accent}35, transparent 55%), linear-gradient(135deg, ${project.brandPalette.primary} 0%, #040916 100%)`,
                        }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5" aria-hidden="true">
                            <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
                            <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
                            <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
                          </div>
                          <span
                            className="text-[11px] font-mono px-3 py-1 rounded-full bg-[#020617]/70 border border-white/15 text-slate-200 truncate max-w-[240px]"
                            dir="ltr"
                          >
                            {project.liveUrl.replace('https://', '').replace(/\/$/, '')}
                          </span>
                        </div>
                        <div className="my-auto text-start space-y-2.5">
                          <span
                            className="inline-block text-xs font-bold px-3 py-1 rounded-md"
                            style={{
                              backgroundColor: `${project.brandPalette.accent}25`,
                              color: project.brandPalette.accent,
                            }}
                          >
                            {isArabic ? project.categoryLabelAr : project.categoryLabelEn}
                          </span>
                          <div className="font-display font-black text-2xl sm:text-3xl text-white">
                            {isArabic ? project.nameAr : project.nameEn}
                          </div>
                          <p className="text-xs sm:text-sm text-slate-300 max-w-md">
                            {isArabic ? project.taglineAr : project.taglineEn}
                          </p>
                        </div>
                      </div>
                    )}

                    <span className="absolute top-4 start-4 font-mono font-black text-xs px-3 py-1 rounded-full bg-[#020617]/80 border border-white/15 text-cyan-300 backdrop-blur-md">
                      {num}
                    </span>
                    {VERIFIED_PROJECT_LOGOS[project.slug] && (
                      <div
                        className={`absolute top-4 end-4 w-11 h-11 rounded-xl ${VERIFIED_PROJECT_LOGOS[project.slug].bg} p-1.5 border border-white/15 shadow-lg flex items-center justify-center`}
                      >
                        <img
                          src={VERIFIED_PROJECT_LOGOS[project.slug].url}
                          alt={`${isArabic ? project.nameAr : project.nameEn} Logo`}
                          width={36}
                          height={36}
                          loading="lazy"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Editorial Details Column */}
                <div
                  className={`lg:col-span-5 space-y-5 text-start ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-3xl font-black text-white/15">{num}</span>
                    <span className="text-xs font-bold text-cyan-400">
                      {isArabic ? project.categoryLabelAr : project.categoryLabelEn}
                    </span>
                  </div>

                  <h3 className="font-display font-black text-2xl sm:text-3xl text-white group-hover:text-cyan-300 transition-colors">
                    {isArabic ? project.nameAr : project.nameEn}
                  </h3>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {isArabic ? project.overviewAr : project.overviewEn}
                  </p>

                  <ul className="space-y-2">
                    {(isArabic ? project.previewHighlightsAr : project.previewHighlightsEn).map((hl, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-slate-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <Layers className="w-3.5 h-3.5 text-slate-400" />
                    {project.verifiedTechnologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => onOpenProject(project.slug)}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                    >
                      <span>{t('عرض دراسة الحالة', 'View Case Study')}</span>
                      <ArrowDir className="w-4 h-4" />
                    </button>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-200 hover:text-cyan-300 text-xs sm:text-sm font-semibold transition-colors"
                    >
                      <span>{t('زيارة الموقع', 'Live Site')}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
