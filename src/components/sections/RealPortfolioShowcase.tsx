import React from 'react';
import { ExternalLink, ArrowLeft, ArrowRight, Globe, Layers, CheckCircle2 } from 'lucide-react';
import { REAL_PORTFOLIO_PROJECTS, RealPortfolioProject } from '../../data/realProjects';
import { useLanguage } from '../../core/i18n/LanguageContext';

interface RealPortfolioShowcaseProps {
  onOpenProject: (slug: string) => void;
  onViewAll?: () => void;
  compact?: boolean;
}

export const RealPortfolioShowcase: React.FC<RealPortfolioShowcaseProps> = ({
  onOpenProject,
  onViewAll,
  compact = false,
}) => {
  const { isArabic, t } = useLanguage();
  const ArrowDir = isArabic ? ArrowLeft : ArrowRight;

  return (
    <section id="real-portfolio" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 text-start">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/25 text-xs font-bold text-cyan-300">
              <Globe className="w-3.5 h-3.5" />
              {t('مشاريع حقيقية منشورة ومباشرة', 'Live Verified Client Projects')}
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white">
              {t('معرض أعمالنا الحقيقية', 'Our Real Project Portfolio')}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {t(
                'مواقع ومنصات حقيقية طوّرتها ونشرتها شركة PRO-SETUP لعملائنا في مصر — يمكنك تصفح تفاصيل كل مشروع أو زيارة الموقع المباشر فوراً.',
                'Real live websites developed and deployed by PRO-SETUP for Egyptian businesses — explore each case study or visit the live site directly.'
              )}
            </p>
          </div>

          {compact && onViewAll && (
            <button
              onClick={onViewAll}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-sm font-bold text-white transition-colors self-start md:self-auto cursor-pointer"
            >
              <span>{t('عرض صفحة الأعمال كاملة', 'View Full Portfolio')}</span>
              <ArrowDir className="w-4 h-4 text-cyan-400" />
            </button>
          )}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {REAL_PORTFOLIO_PROJECTS.map((project: RealPortfolioProject) => (
            <article
              key={project.id}
              className="group rounded-3xl bg-[#081021]/90 border border-white/10 hover:border-cyan-400/40 overflow-hidden transition-all duration-300 flex flex-col justify-between shadow-xl"
            >
              {/* Brand-Matched Visual Browser Preview Header */}
              <div
                className="relative p-6 sm:p-7 border-b border-white/[0.08]"
                style={{
                  background: `linear-gradient(135deg, ${project.brandPalette.primary} 0%, #050B18 100%)`,
                }}
              >
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                  </div>
                  <span
                    className="text-[11px] font-mono px-2.5 py-1 rounded-full border text-slate-200 truncate max-w-[230px]"
                    style={{
                      borderColor: `${project.brandPalette.accent}55`,
                      backgroundColor: `${project.brandPalette.accent}18`,
                    }}
                    dir="ltr"
                  >
                    {project.liveUrl.replace('https://', '').replace(/\/$/, '')}
                  </span>
                </div>

                <div className="space-y-2 text-start">
                  <span
                    className="inline-block text-xs font-bold px-2.5 py-0.5 rounded-md"
                    style={{
                      backgroundColor: `${project.brandPalette.accent}22`,
                      color: project.brandPalette.accent,
                    }}
                  >
                    {isArabic ? project.categoryLabelAr : project.categoryLabelEn}
                  </span>
                  <h3 className="font-display font-black text-xl sm:text-2xl text-white">
                    {isArabic ? project.nameAr : project.nameEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {isArabic ? project.taglineAr : project.taglineEn}
                  </p>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5 text-start">
                <div className="space-y-4">
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {isArabic ? project.overviewAr : project.overviewEn}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-2">
                    {(isArabic ? project.previewHighlightsAr : project.previewHighlightsEn).map((hl, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-slate-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Verified Tech Badges */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <Layers className="w-3.5 h-3.5 text-slate-400" />
                    {project.verifiedTechnologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                  <button
                    onClick={() => onOpenProject(project.slug)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                  >
                    <span>{t('تفاصيل المشروع ودراسة الحالة', 'View Case Study')}</span>
                    <ArrowDir className="w-4 h-4" />
                  </button>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-200 hover:text-cyan-300 text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <span>{t('زيارة الموقع المباشر', 'Visit Live Site')}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
