import React from 'react';
import { Building2, ExternalLink, ArrowLeft, ArrowRight, ShieldCheck, MessageSquare } from 'lucide-react';
import { VERIFIED_CLIENTS } from '../../data/clientsAndTestimonialsData';
import { COMPANY_INFO } from '../../core/config/constants';
import { useLanguage } from '../../core/i18n/LanguageContext';

interface ClientsAndTestimonialsSectionProps {
  onOpenProject: (slug: string) => void;
}

const CLIENT_LOGOS: Record<string, { url: string; bg: string }> = {
  'kitchen-pro': { url: 'https://kitchen-pro-eg.web.app/images/logo.png', bg: 'bg-white' },
  cobra: { url: 'https://cobra-a6508.web.app/images/logo-mark-320.webp', bg: 'bg-[#020617]' },
  'tosel-clinic': { url: 'https://tosel.web.app/favicon.svg', bg: 'bg-white' },
};

export const ClientsAndTestimonialsSection: React.FC<ClientsAndTestimonialsSectionProps> = ({
  onOpenProject,
}) => {
  const { isArabic, t } = useLanguage();
  const ArrowDir = isArabic ? ArrowLeft : ArrowRight;

  return (
    <section
      id="clients-and-testimonials"
      className="py-20 lg:py-24 relative bg-[#060D1E] border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Verified Clients with Real Brand Logos */}
        <div>
          <div className="max-w-2xl mb-10 space-y-3 text-start">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0A1326] border border-cyan-400/25 text-xs font-bold text-cyan-300">
              <Building2 className="w-3.5 h-3.5" />
              {t('عملاؤنا', 'Our Clients')}
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white">
              {t('علامات تجارية وثقت في PRO-SETUP', 'Brands That Worked With PRO-SETUP')}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VERIFIED_CLIENTS.map((client) => {
              const logo = CLIENT_LOGOS[client.id];
              return (
                <div
                  key={client.id}
                  className="p-6 rounded-2xl bg-[#0A1326] border border-white/[0.08] hover:border-cyan-400/35 transition-all flex flex-col justify-between text-start space-y-4"
                >
                  <div className="space-y-3">
                    {/* Real Client Logo */}
                    <div className="flex items-center justify-between gap-3">
                      {logo ? (
                        <div
                          className={`w-12 h-12 rounded-xl ${logo.bg} p-1.5 border border-white/15 flex items-center justify-center shrink-0`}
                        >
                          <img
                            src={logo.url}
                            alt={isArabic ? client.nameAr : client.nameEn}
                            width={40}
                            height={40}
                            loading="lazy"
                            className="w-full h-full object-contain"
                          />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-xl bg-blue-600/15 border border-blue-500/25 flex items-center justify-center text-cyan-400 font-display font-black text-sm shrink-0">
                          TD
                        </div>
                      )}
                      <span className="text-[11px] font-semibold text-cyan-400 text-end">
                        {isArabic ? client.sectorAr : client.sectorEn}
                      </span>
                    </div>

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
              );
            })}
          </div>
        </div>

        {/* Verified Reviews Policy */}
        <div className="rounded-2xl bg-[#0A1326] border border-white/[0.08] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-start">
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
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-bold transition-colors shrink-0"
          >
            <MessageSquare className="w-4 h-4" />
            <span>{t('شاركنا تقييمك', 'Share Your Review')}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
