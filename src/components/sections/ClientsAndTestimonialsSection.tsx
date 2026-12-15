import React from 'react';
import { Building2, ExternalLink, FileText, ArrowLeft, ArrowRight, Info } from 'lucide-react';
import { VERIFIED_CLIENTS, TESTIMONIAL_DRAFTS } from '../../data/clientsAndTestimonialsData';
import { useLanguage } from '../../core/i18n/LanguageContext';

interface ClientsAndTestimonialsSectionProps {
  onOpenProject: (slug: string) => void;
}

export const ClientsAndTestimonialsSection: React.FC<ClientsAndTestimonialsSectionProps> = ({
  onOpenProject,
}) => {
  const { isArabic, t } = useLanguage();
  const ArrowDir = isArabic ? ArrowLeft : ArrowRight;

  return (
    <section id="clients-and-testimonials" className="py-20 relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Part 1: Verified Clients */}
        <div>
          <div className="max-w-2xl mb-10 space-y-3 text-start">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-bold text-cyan-300">
              <Building2 className="w-3.5 h-3.5" />
              {t('عملاؤنا وشركاء النجاح', 'Our Clients & Collaborations')}
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white">
              {t('علامات تجارية عملنا معها', 'Brands We Have Worked With')}
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              {t(
                'نفخر بتعاوننا مع عملاء حقيقيين في قطاعات متنوعة، مع دراسات حالة مباشرة للمشاريع المنشورة.',
                'We are proud to partner with real Egyptian businesses across diverse industries, with live case studies where published.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VERIFIED_CLIENTS.map((client) => (
              <div
                key={client.id}
                className="p-6 rounded-2xl bg-[#081021]/90 border border-white/10 hover:border-cyan-400/35 transition-all flex flex-col justify-between text-start space-y-4"
              >
                <div className="space-y-2">
                  <span className="text-[11px] font-semibold text-cyan-400 block">
                    {isArabic ? client.sectorAr : client.sectorEn}
                  </span>
                  <h3 className="font-display font-black text-lg text-white">
                    {isArabic ? client.nameAr : client.nameEn}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {isArabic ? client.summaryAr : client.summaryEn}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
                  {client.projectSlug ? (
                    <button
                      onClick={() => onOpenProject(client.projectSlug!)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-cyan-400 hover:text-cyan-300 cursor-pointer"
                    >
                      <span>{t('دراسة الحالة', 'Case Study')}</span>
                      <ArrowDir className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <span className="text-[11px] text-slate-500">
                      {t('شراكة عمل موثقة', 'Verified Client')}
                    </span>
                  )}

                  {client.liveUrl && (
                    <a
                      href={client.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-slate-300 hover:text-white"
                    >
                      <span>{t('الموقع', 'Live')}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Credible Testimonials (Draft Templates Pending Client Approval) */}
        <div className="rounded-3xl bg-[#070E1E]/90 border border-white/10 p-7 sm:p-9 space-y-6 text-start">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300">
                <FileText className="w-4 h-4" />
                {t('آراء العملاء — مسودات بانتظار اعتماد العميل', 'Client Testimonials — Draft Templates Pending Approval')}
              </span>
              <h3 className="font-display font-black text-2xl text-white">
                {t('شفافية كاملة في تقييمات العملاء', 'Authentic Client Feedback Policy')}
              </h3>
            </div>

            <div className="flex items-start gap-2 max-w-md text-xs text-slate-300 bg-amber-500/10 border border-amber-400/25 rounded-xl p-3">
              <Info className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              <span>
                {t(
                  'نلتزم في PRO-SETUP بعدم نشر أي تقييم غير حقيقي. النماذج التالية هي مسودات جاهزة لإرسالها للعملاء للحصول على رأيهم الفعلي وموافقتهم قبل النشر الرسمي.',
                  'PRO-SETUP never publishes fabricated reviews. The cards below are clearly marked draft templates ready to be sent to clients for their actual feedback and approval.'
                )}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIAL_DRAFTS.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-2xl bg-white/[0.02] border border-dashed border-white/15 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <span className="inline-block text-[10px] font-bold px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-400/30">
                    {t('مسودة للمراجعة • غير منشورة كتقييم نهائي', 'Draft Template • Pending Client Approval')}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {isArabic ? item.quoteAr : item.quoteEn}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.06]">
                  <div className="font-bold text-sm text-white">
                    {isArabic ? item.clientNameAr : item.clientNameEn}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {isArabic ? item.roleAr : item.roleEn}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
