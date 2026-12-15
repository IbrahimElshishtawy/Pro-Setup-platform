import React from 'react';
import { Code2 } from 'lucide-react';
import { useLanguage } from '../../core/i18n/LanguageContext';

/**
 * Only technologies verified in PRO-SETUP's own platform & live client projects.
 */
const VERIFIED_STACK = [
  { name: 'React', roleAr: 'واجهات تفاعلية حديثة', roleEn: 'Modern UI Engineering' },
  { name: 'Next.js', roleAr: 'مواقع سريعة ومهيأة لـ SEO', roleEn: 'Fast SEO-Ready Web Apps' },
  { name: 'TypeScript', roleAr: 'أكواد مستقرة وموثوقة', roleEn: 'Type-Safe Architecture' },
  { name: 'Tailwind CSS', roleAr: 'تصميم متجاوب دقيق', roleEn: 'Responsive Design Systems' },
  { name: 'Vite', roleAr: 'بناء وأداء فائق السرعة', roleEn: 'High-Speed Frontend Builds' },
  { name: 'Firebase Hosting', roleAr: 'استضافة سحابية سريعة وآمنة', roleEn: 'Global Cloud Hosting' },
  { name: 'Firebase Storage', roleAr: 'إدارة وسائط وصور المشاريع', roleEn: 'Scalable Media Storage' },
  { name: 'Cloud Firestore', roleAr: 'قواعد بيانات لحظية', roleEn: 'Real-Time Cloud Database' },
];

export const TechCapabilitiesSection: React.FC = () => {
  const { isArabic, t } = useLanguage();

  return (
    <section id="tech-capabilities" className="py-16 lg:py-20 relative bg-[#060D1E] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 text-start">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-cyan-400">
              <Code2 className="w-4 h-4" />
              {t('التقنيات المستخدمة فعلياً في مشاريعنا', 'VERIFIED TECHNOLOGY STACK')}
            </span>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-white">
              {t('أدوات وتقنيات حديثة نعتمد عليها في التنفيذ', 'Modern Technologies Powering Our Live Work')}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {VERIFIED_STACK.map((tech) => (
            <div
              key={tech.name}
              className="p-4 rounded-2xl bg-[#070F20] border border-white/[0.08] text-start space-y-1"
            >
              <div className="font-mono font-bold text-sm text-white">{tech.name}</div>
              <div className="text-xs text-slate-400">
                {isArabic ? tech.roleAr : tech.roleEn}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
