import React, { useState, useEffect, useRef } from 'react';
import {
  Menu,
  X,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Globe,
  TrendingUp,
  Palette,
  Code2,
  ShieldCheck,
  Sparkles,
  MessageSquare,
} from 'lucide-react';
import { NAV_LINKS, MEGA_MENU_CATEGORIES, COMPANY_INFO } from '../../core/config/constants';
import { Button } from '../ui/Button';
import { ActivePage } from '../../core/types/common';
import { useLanguage } from '../../core/i18n/LanguageContext';

export interface NavbarProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage) => void;
  onOpenQuote: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activePage, onNavigate, onOpenQuote }) => {
  const { lang, isArabic, toggleLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesMegaMenuOpen, setServicesMegaMenuOpen] = useState(false);
  const [mobileServicesAccordionOpen, setMobileServicesAccordionOpen] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState<string>('digital');

  const menuTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ArrowDir = isArabic ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleMouseEnterMenu = () => {
    if (menuTimeoutRef.current) clearTimeout(menuTimeoutRef.current);
    setServicesMegaMenuOpen(true);
  };

  const handleMouseLeaveMenu = () => {
    menuTimeoutRef.current = setTimeout(() => setServicesMegaMenuOpen(false), 180);
  };

  const handleLinkClick = (pageId: string) => {
    onNavigate(pageId as ActivePage);
    setMobileMenuOpen(false);
    setServicesMegaMenuOpen(false);
  };

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'TrendingUp':
        return TrendingUp;
      case 'Palette':
        return Palette;
      case 'Code2':
        return Code2;
      case 'ShieldCheck':
        return ShieldCheck;
      default:
        return Sparkles;
    }
  };

  const isServicesActive = [
    'services',
    'digital-marketing',
    'design-branding',
    'software-technology',
    'technical-services',
    'security-surveillance',
    'photography-video',
    'advertising',
  ].includes(activePage);

  const cleanPhone = COMPANY_INFO.contact.whatsappNumber.replace(/[^0-9]/g, '');
  const whatsappNavHref = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    t('مرحباً فريق PRO-SETUP، أود الاستفسار عن خدماتكم.', 'Hello PRO-SETUP team, I would like to inquire about your services.')
  )}`;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#020617]/92 backdrop-blur-2xl border-b border-white/[0.08] shadow-[0_10px_30px_rgba(0,0,0,0.65)] py-3'
          : 'bg-[#020617]/60 backdrop-blur-md py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Official PRO-SETUP Logo */}
          <button
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-xl cursor-pointer select-none shrink-0"
            aria-label={t('الرئيسية - PRO-SETUP', 'Home - PRO-SETUP')}
          >
            <img
              src={COMPANY_INFO.logoPath}
              alt="PRO-SETUP"
              width={44}
              height={44}
              className="h-11 w-auto max-w-[140px] object-contain rounded-lg transition-transform duration-300 group-hover:scale-105"
            />
            <div className="hidden sm:flex flex-col text-start">
              <span className="font-display font-black text-base tracking-tight text-white leading-tight">
                PRO-SETUP
              </span>
              <span className="text-[11px] text-slate-400 font-medium leading-tight">
                {t('دعاية وإعلان • برمجيات • كاميرات مراقبة', 'Advertising • Software • Surveillance')}
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav
            aria-label={t('التنقل الرئيسي', 'Main Navigation')}
            className="hidden lg:flex items-center gap-1 bg-[#080D1A]/85 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/[0.08]"
          >
            {NAV_LINKS.map((link) => {
              const label = isArabic ? link.label : link.labelEn;
              if (link.id === 'services') {
                return (
                  <div
                    key={link.id}
                    className="relative"
                    onMouseEnter={handleMouseEnterMenu}
                    onMouseLeave={handleMouseLeaveMenu}
                  >
                    <button
                      onClick={() => handleLinkClick('services')}
                      className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                        isServicesActive
                          ? 'text-white bg-white/[0.1] font-bold'
                          : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
                      }`}
                      aria-expanded={servicesMegaMenuOpen}
                    >
                      <span>{label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          servicesMegaMenuOpen ? 'rotate-180 text-cyan-400' : 'text-slate-400'
                        }`}
                      />
                    </button>

                    {servicesMegaMenuOpen && (
                      <div
                        className="absolute top-full -end-24 mt-3 w-[760px] p-6 rounded-3xl bg-[#030712]/98 backdrop-blur-2xl border border-white/10 shadow-2xl z-50 text-start"
                        onMouseEnter={handleMouseEnterMenu}
                        onMouseLeave={handleMouseLeaveMenu}
                      >
                        <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] mb-5">
                          <div>
                            <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block font-mono">
                              PRO-SETUP SERVICES
                            </span>
                            <h3 className="text-base font-black text-white mt-0.5">
                              {t('خدمات متكاملة لنمو أعمالك في مصر', 'Integrated Solutions for Business Growth')}
                            </h3>
                          </div>
                          <button
                            onClick={() => handleLinkClick('services')}
                            className="inline-flex items-center gap-1 text-xs text-slate-300 hover:text-cyan-400 transition-colors cursor-pointer"
                          >
                            <span>{t('عرض كل الخدمات', 'View all services')}</span>
                            <ArrowDir className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="grid grid-cols-4 gap-3.5">
                          {MEGA_MENU_CATEGORIES.map((cat) => {
                            const Icon = getCategoryIcon(cat.icon);
                            const isHovered = hoveredCategory === cat.id;
                            return (
                              <div
                                key={cat.id}
                                onMouseEnter={() => setHoveredCategory(cat.id)}
                                className={`p-4 rounded-2xl transition-all duration-200 flex flex-col justify-between ${
                                  isHovered
                                    ? 'bg-[#0D182E] border border-cyan-400/40'
                                    : 'bg-[#070D1A]/70 border border-white/[0.06] hover:bg-[#0B1528]'
                                }`}
                              >
                                <div className="space-y-2.5">
                                  <div className="flex items-center gap-2">
                                    <div
                                      className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                                        isHovered ? 'bg-blue-600 text-white' : 'bg-white/5 text-cyan-400'
                                      }`}
                                    >
                                      <Icon className="w-4 h-4" />
                                    </div>
                                    <h4 className="text-xs font-bold text-white">
                                      {isArabic ? cat.title : cat.titleEn}
                                    </h4>
                                  </div>
                                  <p className="text-[11px] text-slate-400 leading-snug">
                                    {isArabic ? cat.shortDesc : cat.shortDescEn}
                                  </p>
                                  <div className="pt-2 space-y-1.5 border-t border-white/[0.06]">
                                    {cat.services.map((svc, idx) => (
                                      <button
                                        key={idx}
                                        onClick={() => handleLinkClick(svc.path)}
                                        className="w-full text-start text-xs text-slate-300 hover:text-cyan-400 transition-colors py-0.5 block cursor-pointer"
                                      >
                                        {isArabic ? svc.name : svc.nameEn}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              const isActive =
                activePage === link.id || (link.id === 'portfolio' && activePage === 'project-detail');

              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`px-3.5 py-2 rounded-full text-sm font-medium transition-all duration-200 relative cursor-pointer ${
                    isActive
                      ? 'text-white bg-white/[0.1] font-bold'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  <span>{label}</span>
                  {isActive && (
                    <span className="absolute bottom-1 start-1/2 -translate-x-1/2 w-4 h-[2px] bg-cyan-400 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop Actions: Language Switcher + CTA */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <button
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-bold text-slate-200 transition-colors cursor-pointer"
              aria-label={t('Switch to English', 'التبديل إلى العربية')}
            >
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
            </button>

            <Button variant="primary" size="sm" icon={ArrowDir} glow onClick={onOpenQuote}>
              {t('ابدأ مشروعك', 'Start Project')}
            </Button>
          </div>

          {/* Mobile Actions */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-white/[0.06] border border-white/10 text-xs font-bold text-slate-200 cursor-pointer"
              aria-label={t('Switch to English', 'التبديل إلى العربية')}
            >
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              <span>{lang === 'ar' ? 'EN' : 'AR'}</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-white/[0.06] text-slate-200 border border-white/10 hover:border-cyan-400/50 focus:outline-none cursor-pointer"
              aria-label={t('تبديل القائمة', 'Toggle menu')}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 bg-black/80 z-40"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="lg:hidden fixed inset-x-0 top-[68px] bottom-0 bg-[#030712] border-t border-white/10 p-5 shadow-2xl z-50 overflow-y-auto text-start">
            <div className="flex flex-col space-y-2.5 pb-8">
              {NAV_LINKS.map((link) => {
                if (link.id === 'services') {
                  return (
                    <div key={link.id} className="rounded-xl border border-white/10 overflow-hidden bg-[#0b1322]">
                      <button
                        onClick={() => setMobileServicesAccordionOpen(!mobileServicesAccordionOpen)}
                        className="w-full px-4 py-3 text-sm font-bold text-white flex items-center justify-between cursor-pointer"
                      >
                        <span>{isArabic ? link.label : link.labelEn}</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            mobileServicesAccordionOpen ? 'rotate-180 text-cyan-400' : 'text-slate-400'
                          }`}
                        />
                      </button>
                      {mobileServicesAccordionOpen && (
                        <div className="p-3 border-t border-white/10 space-y-2 bg-[#060c16]">
                          <button
                            onClick={() => handleLinkClick('services')}
                            className="w-full text-start px-3 py-2 rounded-lg bg-blue-600/20 text-xs font-bold text-cyan-300 cursor-pointer"
                          >
                            {t('عرض كافة الخدمات', 'All Services')}
                          </button>
                          {MEGA_MENU_CATEGORIES.map((cat) => (
                            <button
                              key={cat.id}
                              onClick={() => handleLinkClick(cat.targetPage)}
                              className="w-full text-start px-3 py-2 rounded-lg bg-[#0b162c] text-xs font-semibold text-slate-200 hover:text-cyan-300 cursor-pointer block"
                            >
                              {isArabic ? cat.title : cat.titleEn}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }
                const isActive = activePage === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleLinkClick(link.id)}
                    className={`w-full px-4 py-3 rounded-xl text-sm font-bold text-start transition-all cursor-pointer ${
                      isActive
                        ? 'bg-blue-600 text-white'
                        : 'bg-[#0b1322] text-slate-100 border border-white/10 hover:bg-[#121f36]'
                    }`}
                  >
                    {isArabic ? link.label : link.labelEn}
                  </button>
                );
              })}

              <div className="pt-4 border-t border-white/10 space-y-2.5">
                <a
                  href={whatsappNavHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{t('تواصل عبر واتساب', 'Chat on WhatsApp')}</span>
                </a>
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenQuote();
                  }}
                  className="w-full font-bold py-3 text-sm"
                >
                  {t('اطلب عرض سعر الآن', 'Request a Quote')}
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
};
