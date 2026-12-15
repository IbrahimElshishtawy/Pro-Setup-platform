import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Mail, MapPin, MessageSquare, Send } from 'lucide-react';
import { COMPANY_INFO } from '../../core/config/constants';
import { Button } from '../ui/Button';
import { SocialIcons } from '../common/SocialIcons';
import { subscribeNewsletter } from '../../core/firebase/firestore';
import { ActivePage } from '../../core/types/common';
import { useLanguage } from '../../core/i18n/LanguageContext';

export interface FooterProps {
  onNavigate: (page: ActivePage) => void;
  onOpenQuote: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenQuote }) => {
  const { isArabic, t } = useLanguage();
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const ArrowDir = isArabic ? ArrowLeft : ArrowRight;

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setIsLoading(true);
    await subscribeNewsletter(email);
    setIsLoading(false);
    setIsSubscribed(true);
    setEmail('');
  };

  const handleNav = (page: ActivePage) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#02050E] border-t border-white/[0.08] pt-14 pb-8 overflow-hidden text-start">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-white/[0.08]">
          {/* Column 1: Official Brand & Logo */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={COMPANY_INFO.logoPath}
                alt="PRO-SETUP"
                width={52}
                height={52}
                className="h-12 w-auto max-w-[150px] object-contain rounded-lg"
                loading="lazy"
              />
              <div>
                <span className="font-display font-black text-xl text-white block leading-tight">
                  PRO-SETUP
                </span>
                <span className="text-xs text-slate-400">
                  {t('المحلة الكبرى، الغربية، مصر', 'El Mahalla El Kubra, Gharbia, Egypt')}
                </span>
              </div>
            </div>

            <p className="text-sm font-semibold text-cyan-400">
              {isArabic ? COMPANY_INFO.tagline : COMPANY_INFO.taglineEn}
            </p>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm">
              {isArabic ? COMPANY_INFO.subDescription : COMPANY_INFO.subDescriptionEn}
            </p>

            {/* Newsletter */}
            <div className="pt-2">
              <span className="text-xs font-bold text-slate-200 block mb-2">
                {t('اشترك لمتابعة أحدث أعمالنا', 'Subscribe for our latest updates')}
              </span>
              {isSubscribed ? (
                <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 px-3.5 py-2.5 rounded-xl border border-emerald-500/20 max-w-sm">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{t('شكراً لاشتراكك معنا.', 'Thank you for subscribing.')}</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex items-center gap-2 max-w-sm">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t('أدخل بريدك الإلكتروني', 'Enter your email')}
                    required
                    aria-label={t('البريد الإلكتروني', 'Email address')}
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-white/[0.04] text-xs text-white placeholder-slate-500 border border-white/10 focus:outline-none focus:border-cyan-400 transition-colors"
                  />
                  <Button
                    type="submit"
                    variant="primary"
                    size="sm"
                    isLoading={isLoading}
                    icon={Send}
                    className="text-xs px-4 font-bold"
                  >
                    {t('اشتراك', 'Join')}
                  </Button>
                </form>
              )}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              {t('روابط سريعة', 'Quick Links')}
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button onClick={() => handleNav('home')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  {t('الرئيسية', 'Home')}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('services')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  {t('خدماتنا', 'Services')}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('portfolio')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  {t('معرض المشاريع', 'Project Portfolio')}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('advertising-portfolio')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  {t('معرض الفيديو والإعلانات', 'Video & Ads Portfolio')}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('about')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  {t('عن الشركة', 'About Us')}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('process')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  {t('منهجية العمل', 'Our Workflow')}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('contact')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  {t('تواصل معنا', 'Contact')}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Core Services */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              {t('خدماتنا الرئيسية', 'Core Services')}
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button onClick={() => handleNav('advertising')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  {t('الدعاية والإعلان والتسويق', 'Advertising & Marketing')}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('digital-marketing')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  {t('الحملات الإعلانية الرقمية', 'Digital Ad Campaigns')}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('design-branding')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  {t('التصميم والهوية البصرية', 'Graphic Design & Identity')}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('photography-video')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  {t('المونتاج وإنتاج الفيديو', 'Video Production & Editing')}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('security-surveillance')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  {t('تركيب كاميرات المراقبة', 'CCTV Surveillance')}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('software-technology')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  {t('المواقع والتطبيقات والبرمجيات', 'Web, Mobile & Software')}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Verified Contact & Location */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              {t('التواصل والمقر الرسمي', 'Contact & Location')}
            </h4>

            <SocialIcons size="lg" variant="glow" />

            <div className="pt-2 space-y-2.5 text-xs text-slate-300 border-t border-white/[0.06]">
              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={COMPANY_INFO.contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors"
                >
                  {t('واتساب / هاتف:', 'WhatsApp / Phone:')}{' '}
                  <span className="text-white font-mono" dir="ltr">
                    {COMPANY_INFO.contact.phone}
                  </span>
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.contact.email}`}
                  className="hover:text-cyan-400 transition-colors font-mono"
                >
                  {COMPANY_INFO.contact.email}
                </a>
              </div>

              <a
                href={COMPANY_INFO.contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-slate-300 hover:text-cyan-400 transition-colors"
              >
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  {isArabic ? COMPANY_INFO.contact.address : COMPANY_INFO.contact.addressEn}
                </span>
              </a>
            </div>

            <Button
              variant="glass"
              size="sm"
              onClick={onOpenQuote}
              icon={ArrowDir}
              className="w-full text-xs py-2.5 font-bold"
            >
              {t('اطلب عرض سعر لمشروعك', 'Request a Project Quote')}
            </Button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>
            © {new Date().getFullYear()} PRO-SETUP ({t('شركة برو سيت اب', 'PRO-SETUP Egypt')}).{' '}
            {t('جميع الحقوق محفوظة.', 'All rights reserved.')}
          </span>
          <span className="text-slate-400">
            {t('المحلة الكبرى، محافظة الغربية، مصر', 'El Mahalla El Kubra, Gharbia, Egypt')}
          </span>
        </div>
      </div>
    </footer>
  );
};
