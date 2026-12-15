import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Target,
  Layers,
  Briefcase,
  Sparkles,
} from 'lucide-react';
import { REAL_PORTFOLIO_PROJECTS } from '../../data/realProjects';
import { useLanguage } from '../../core/i18n/LanguageContext';
import { Button } from '../../components/ui/Button';

interface ProjectDetailPageProps {
  slug: string;
  onBack: () => void;
  onSelectProject: (slug: string) => void;
  onOpenQuote: (service?: string) => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  slug,
  onBack,
  onSelectProject,
  onOpenQuote,
}) => {
  const { isArabic, t } = useLanguage();
  const project = REAL_PORTFOLIO_PROJECTS.find((p) => p.slug === slug) || REAL_PORTFOLIO_PROJECTS[0];
  const otherProjects = REAL_PORTFOLIO_PROJECTS.filter((p) => p.slug !== project.slug);
  const BackArrow = isArabic ? ArrowRight : ArrowLeft;
  const ForwardArrow = isArabic ? ArrowLeft : ArrowRight;

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-start">
        {/* Back Breadcrumb */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-cyan-400 transition-colors cursor-pointer"
        >
          <BackArrow className="w-4 h-4" />
          <span>{t('العودة إلى معرض الأعمال', 'Back to Portfolio')}</span>
        </button>

        {/* Hero Banner */}
        <div
          className="rounded-3xl border border-white/10 p-8 sm:p-10 lg:p-12 shadow-2xl"
          style={{
            background: `linear-gradient(135deg, ${project.brandPalette.primary} 0%, #050B18 100%)`,
          }}
        >
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span
              className="text-xs font-bold px-3 py-1 rounded-full"
              style={{
                backgroundColor: `${project.brandPalette.accent}24`,
                color: project.brandPalette.accent,
              }}
            >
              {isArabic ? project.categoryLabelAr : project.categoryLabelEn}
            </span>
            <span className="text-xs text-slate-300 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
              {isArabic ? project.industryAr : project.industryEn}
            </span>
          </div>

          <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
            {isArabic ? project.nameAr : project.nameEn}
          </h1>

          <p className="text-base sm:text-lg text-slate-200 max-w-3xl leading-relaxed mb-8">
            {isArabic ? project.taglineAr : project.taglineEn}
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-colors shadow-lg"
            >
              <span>{t('زيارة الموقع المباشر', 'Visit Live Website')}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <Button
              variant="glass"
              size="md"
              icon={ForwardArrow}
              onClick={() => onOpenQuote(isArabic ? project.nameAr : project.nameEn)}
            >
              {t('اطلب مشروعاً مشابهاً', 'Request a Similar Project')}
            </Button>
          </div>
        </div>

        {/* Overview & Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          <div className="lg:col-span-2 space-y-7">
            {/* Project Overview */}
            <div className="rounded-3xl bg-[#081021]/90 border border-white/10 p-7 space-y-3">
              <h2 className="font-display font-bold text-xl text-white">
                {t('نظرة عامة على المشروع', 'Project Overview')}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {isArabic ? project.overviewAr : project.overviewEn}
              </p>
            </div>

            {/* Project Objectives */}
            <div className="rounded-3xl bg-[#081021]/90 border border-white/10 p-7 space-y-4">
              <h2 className="font-display font-bold text-xl text-white flex items-center gap-2">
                <Target className="w-5 h-5 text-cyan-400" />
                {t('أهداف المشروع', 'Project Objectives')}
              </h2>
              <ul className="space-y-2.5">
                {(isArabic ? project.objectivesAr : project.objectivesEn).map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Main Features */}
            <div className="rounded-3xl bg-[#081021]/90 border border-white/10 p-7 space-y-4">
              <h2 className="font-display font-bold text-xl text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                {t('المميزات الرئيسية المنفذة', 'Main Features Delivered')}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {(isArabic ? project.mainFeaturesAr : project.mainFeaturesEn).map((feat, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07] text-sm text-slate-200"
                  >
                    {feat}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar: Services, Verified Tech & Palette */}
          <aside className="space-y-6">
            <div className="rounded-3xl bg-[#081021]/90 border border-white/10 p-6 space-y-4">
              <h3 className="font-display font-bold text-lg text-white">
                {t('الخدمات المقدمة من PRO-SETUP', 'Services Delivered')}
              </h3>
              <ul className="space-y-2.5">
                {(isArabic ? project.servicesDeliveredAr : project.servicesDeliveredEn).map((svc, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{svc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-[#081021]/90 border border-white/10 p-6 space-y-4">
              <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                {t('التقنيات الموثقة', 'Verified Technologies')}
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.verifiedTechnologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/10 text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-[#081021]/90 border border-white/10 p-6 space-y-3">
              <h3 className="font-display font-bold text-sm text-white">
                {t('لوحة الألوان والهوية البصرية', 'Visual Identity Palette')}
              </h3>
              <div className="flex items-center gap-3">
                {[project.brandPalette.primary, project.brandPalette.secondary, project.brandPalette.accent].map(
                  (color) => (
                    <div key={color} className="flex flex-col items-center gap-1">
                      <span
                        className="w-10 h-10 rounded-xl border border-white/20 shadow"
                        style={{ backgroundColor: color }}
                      />
                      <span className="text-[10px] font-mono text-slate-400">{color}</span>
                    </div>
                  )
                )}
              </div>
            </div>
          </aside>
        </div>

        {/* Other Projects */}
        <div className="pt-6 border-t border-white/10 space-y-5">
          <h2 className="font-display font-bold text-xl text-white">
            {t('مشاريع أخرى من تنفيذ PRO-SETUP', 'More Projects by PRO-SETUP')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {otherProjects.map((item) => (
              <button
                key={item.id}
                onClick={() => onSelectProject(item.slug)}
                className="p-5 rounded-2xl bg-[#081021]/90 hover:bg-[#0D1A34] border border-white/10 hover:border-cyan-400/40 text-start transition-all cursor-pointer"
              >
                <span className="text-[11px] font-bold text-cyan-400 block mb-1">
                  {isArabic ? item.categoryLabelAr : item.categoryLabelEn}
                </span>
                <span className="font-display font-bold text-base text-white block">
                  {isArabic ? item.nameAr : item.nameEn}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
