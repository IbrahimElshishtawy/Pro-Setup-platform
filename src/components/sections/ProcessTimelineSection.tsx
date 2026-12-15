import React from 'react';
import { useLanguage } from '../../core/i18n/LanguageContext';

const PROCESS_STEPS = [
  {
    num: '01',
    titleAr: 'فهم المشروع',
    titleEn: 'Understanding the Project',
    descAr: 'ندرس نشاطك التجاري، أهدافك، وجمهورك المستهدف بدقة قبل وضع أي خطة.',
    descEn: 'We study your business, goals, and target audience before proposing any plan.',
  },
  {
    num: '02',
    titleAr: 'التخطيط والاستراتيجية',
    titleEn: 'Planning & Strategy',
    descAr: 'نحدد نطاق العمل، الهيكل التقني أو الإعلاني، والجدول الزمني للتنفيذ.',
    descEn: 'We define scope, technical or campaign architecture, and delivery milestones.',
  },
  {
    num: '03',
    titleAr: 'التصميم والتوجيه الإبداعي',
    titleEn: 'Design & Creative Direction',
    descAr: 'نصمم واجهات وهويات ومحتوى مرئي متناسق يعكس قيمة علامتك التجارية.',
    descEn: 'We craft cohesive visual identities, interfaces, and creative assets.',
  },
  {
    num: '04',
    titleAr: 'التطوير والتنفيذ',
    titleEn: 'Development & Implementation',
    descAr: 'ننفذ البرمجة أو التصوير والمونتاج أو تركيب الأنظمة بمعايير جودة عالية.',
    descEn: 'We build the software, produce the media, or install systems cleanly.',
  },
  {
    num: '05',
    titleAr: 'الاختبار وضمان الجودة',
    titleEn: 'Testing & Quality Assurance',
    descAr: 'نراجع الأداء، التجاوب على الجوال، وسلامة كل تفصيلة قبل الإطلاق.',
    descEn: 'We verify performance, mobile responsiveness, and reliability before launch.',
  },
  {
    num: '06',
    titleAr: 'التسليم والدعم',
    titleEn: 'Delivery & Support',
    descAr: 'نسلّم المشروع جاهزاً للتشغيل مع متابعة ودعم فني مستمر.',
    descEn: 'We launch smoothly and stay available for ongoing technical support.',
  },
];

export const ProcessTimelineSection: React.FC = () => {
  const { isArabic, t } = useLanguage();

  return (
    <section id="our-process" className="py-20 lg:py-24 relative bg-[#020617] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 space-y-3 text-start">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-400 block">
            {t('منهجية العمل', 'OUR WORKFLOW')}
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white">
            {t('كيف نحول فكرتك إلى مشروع جاهز للانطلاق', 'How We Take Your Project From Idea to Launch')}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.num}
              className="p-5 rounded-2xl bg-[#070F20] border border-white/[0.08] hover:border-cyan-400/35 transition-colors flex flex-col justify-between text-start space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono font-black text-2xl text-cyan-400">{step.num}</span>
                <span className="w-2 h-2 rounded-full bg-blue-500" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display font-bold text-sm text-white">
                  {isArabic ? step.titleAr : step.titleEn}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {isArabic ? step.descAr : step.descEn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
