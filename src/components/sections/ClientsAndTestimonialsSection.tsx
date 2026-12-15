import React from 'react';
import { Building2, ExternalLink, ArrowLeft, ArrowRight, ShieldCheck, MessageSquare } from 'lucide-react';
import { VERIFIED_CLIENTS } from '../../data/clientsAndTestimonialsData';
import { COMPANY_INFO } from '../../core/config/constants';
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
    <section id="clients-and-testimonials" className="py-20 lg:py-24 relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Verified Clients */}
        <div>
          <div className="max-w-2xl mb-10 space-y-3 text-start">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-bold text-cyan-300">
              <Building2 className="w-3.5 h-3.5" />
              {t('عملاؤنا', 'Our Clients')}
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white">
              {t('علامات تجارية وثقت في PRO-SETUP', 'Brands That Worked With PRO-SETUP')}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VERIFIED_CLIENTS.map((client) => (
              <div
                key={client.id}
                className="p-6 rounded-2xl bg-[#070F20] border border-white/[0.08] hover:border-cyan-400/35 transition-all flex flex-col justify-between text-start space-y-4"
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

                <div className="pt-3 border-t border-white/[0.07] flex items-center justify-between gap-2">
                  {client.projectSlug ? (
                    <button
                      onClick={() => onOpenProject(client.projectSlug!)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-cyan-400 hover:text-cyan-300 cursor-pointer"
                    >
                      <span>{t('تفاصيل العمل', 'Case Study')}</span>
                      <ArrowDir className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <span className="text-[11px] text-slate-500">
                      {t('عميل موثق', 'Verified Client')}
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

        {/* Verified Reviews Policy (Unapproved sample testimonials remain unpublished) */}
        <div className="rounded-2xl bg-[#070F20] border border-white/[0.08] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-start">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              <span>{t('آراء العملاء المعتمدة فقط', 'Verified Client Reviews Only')}</span>
            </div>
            <h3 className="font-display font-bold text-xl text-white">
              {t('ننشر فقط تقييمات العملاء الحقيقية بعد موافقتهم', 'We Only Publish Real, Client-Approved Reviews')}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              {t(
                'هل تعاملت مع فريق PRO-SETUP؟ يسعدنا استقبال تقييمك الحقيقي لنشره هنا باسم علامتك التجارية.',
                'Have you worked with PRO-SETUP? Share your genuine feedback with our team to be featured here.'
              )}
            </p>
          </div>

          <a
            href={`${COMPANY_INFO.contact.whatsapp}?text=${encodeURIComponent(
              t('مرحباً فريق PRO-SETUP، أود مشاركة تقييمي لتجربة العمل معكم.', 'Hello PRO-SETUP team, I would like to share my client review.')
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-blue-600 border border-white/10 text-white text-xs sm:text-sm font-bold transition-colors shrink-0"
          >
            <MessageSquare className="w-4 h-4" />
            <span>{t('شاركنا تقييمك', 'Share Your Review')}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
