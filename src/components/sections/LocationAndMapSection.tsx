import React from 'react';
import { MapPin, Navigation, Phone, Mail, Clock, MessageSquare } from 'lucide-react';
import { COMPANY_INFO } from '../../core/config/constants';
import { useLanguage } from '../../core/i18n/LanguageContext';

export const LocationAndMapSection: React.FC = () => {
  const { isArabic, t } = useLanguage();

  return (
    <section id="location-map" className="py-20 relative bg-[#020617] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Address & Contact Details */}
          <div className="lg:col-span-5 rounded-3xl bg-[#081021]/90 border border-white/10 p-7 sm:p-8 flex flex-col justify-between space-y-6 text-start">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/25 text-xs font-bold text-cyan-300">
                <MapPin className="w-3.5 h-3.5" />
                {t('موقعنا على الخريطة', 'Our Office Location')}
              </span>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-white">
                {t('تفضل بزيارة مقر PRO-SETUP في المحلة الكبرى', 'Visit PRO-SETUP in El Mahalla El Kubra')}
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {isArabic ? COMPANY_INFO.contact.address : COMPANY_INFO.contact.addressEn}
              </p>
            </div>

            <div className="space-y-3.5 pt-2 border-t border-white/[0.08] text-sm">
              <a
                href={`tel:${COMPANY_INFO.contact.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 text-slate-200 hover:text-cyan-400 transition-colors"
              >
                <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="font-mono" dir="ltr">
                  {COMPANY_INFO.contact.phone}
                </span>
              </a>

              <a
                href={`mailto:${COMPANY_INFO.contact.email}`}
                className="flex items-center gap-3 text-slate-200 hover:text-cyan-400 transition-colors"
              >
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="font-mono">{COMPANY_INFO.contact.email}</span>
              </a>

              <div className="flex items-center gap-3 text-slate-300">
                <Clock className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>{isArabic ? COMPANY_INFO.contact.workingHours : COMPANY_INFO.contact.workingHoursEn}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={COMPANY_INFO.contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold transition-colors"
              >
                <Navigation className="w-4 h-4" />
                <span>{t('الحصول على الاتجاهات', 'Get Directions')}</span>
              </a>
              <a
                href={COMPANY_INFO.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{t('واتساب مباشر', 'WhatsApp')}</span>
              </a>
            </div>
          </div>

          {/* Embedded Google Map (Lazy-loaded, Mobile Optimized) */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-white/10 bg-[#040814] min-h-[340px] lg:min-h-[420px] shadow-xl">
            <iframe
              title={t('موقع شركة PRO-SETUP في المحلة الكبرى على خرائط جوجل', 'PRO-SETUP El Mahalla El Kubra Location on Google Maps')}
              src={COMPANY_INFO.contact.googleMapsEmbedUrl}
              className="w-full h-full min-h-[340px] lg:min-h-[420px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
};
