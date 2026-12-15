import React, { useState, useEffect, useCallback } from 'react';
import { ActivePage } from './core/types/common';
import { ProjectItem } from './core/types/portfolio';
import { CourseCategoryId } from './core/types/academy';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ScrollProgress } from './components/common/ScrollProgress';
import { FloatingWhatsApp } from './components/common/FloatingWhatsApp';
import { BackgroundAtmosphere } from './components/common/BackgroundAtmosphere';
import { ProjectDetailModal } from './components/modals/ProjectDetailModal';
import { VideoPlayerModal } from './components/modals/VideoPlayerModal';
import { QuoteModal } from './components/modals/QuoteModal';
import { useLanguage } from './core/i18n/LanguageContext';
import { applyRouteSeo, SITE_URL } from './core/seo/seoConfig';
import { REAL_PORTFOLIO_PROJECTS } from './data/realProjects';

// Home & Agency Sections
import { AgencyHeroSection } from './features/home/AgencyHeroSection';
import { EditorialIntroSection } from './components/sections/EditorialIntroSection';
import { CoreServicesGridSection } from './components/sections/CoreServicesGridSection';
import { RealPortfolioShowcase } from './components/sections/RealPortfolioShowcase';
import { VideoPortfolioSection } from './components/sections/VideoPortfolioSection';
import { SecurityShowcaseSection } from './components/sections/SecurityShowcaseSection';
import { ProcessTimelineSection } from './components/sections/ProcessTimelineSection';
import { TechCapabilitiesSection } from './components/sections/TechCapabilitiesSection';
import { ClientsAndTestimonialsSection } from './components/sections/ClientsAndTestimonialsSection';
import { WhyChooseUs } from './features/home/WhyChooseUs';
import { LocationAndMapSection } from './components/sections/LocationAndMapSection';
import { CtaBanner } from './components/sections/CtaBanner';

// Dedicated Sub-Pages
import { ServicesPage } from './features/services/ServicesPage';
import { DigitalMarketingPage } from './features/services/DigitalMarketingPage';
import { DesignBrandingPage } from './features/services/DesignBrandingPage';
import { SoftwareTechPage } from './features/services/SoftwareTechPage';
import { SecuritySurveillancePage } from './features/services/SecuritySurveillancePage';
import { PhotographyVideoPage } from './features/services/PhotographyVideoPage';
import { AdvertisingPage } from './features/services/AdvertisingPage';
import { ProjectDetailPage } from './features/portfolio/ProjectDetailPage';
import { AboutPage } from './features/about/AboutPage';
import { ProcessPage } from './features/process/ProcessPage';
import { ContactPage } from './features/contact/ContactPage';
import { FaqPage } from './features/faq/FaqPage';
import { NotFoundPage } from './features/common/NotFoundPage';

// Academy & Technical Services Pages (Preserved)
import { AcademyLandingPage } from './features/academy/AcademyLandingPage';
import { CourseCatalogPage } from './features/academy/CourseCatalogPage';
import { CourseDetailPage } from './features/academy/CourseDetailPage';
import { LearningPathsPage } from './features/academy/LearningPathsPage';
import { AcademyAboutPage } from './features/academy/AcademyAboutPage';
import { AcademyRegisterPage } from './features/academy/AcademyRegisterPage';
import { TechnicalServicesPage } from './features/services/TechnicalServicesPage';

const PATH_TO_PAGE: Record<string, ActivePage> = {
  '': 'home',
  'services': 'services',
  'services/digital-marketing': 'digital-marketing',
  'services/design-branding': 'design-branding',
  'services/software-technology': 'software-technology',
  'services/security-surveillance': 'security-surveillance',
  'services/photography-video': 'photography-video',
  'services/advertising': 'advertising',
  'portfolio': 'portfolio',
  'advertising-portfolio': 'advertising-portfolio',
  'about': 'about',
  'process': 'process',
  'contact': 'contact',
  'faq': 'faq',
  'technical-services': 'technical-services',
  'academy': 'academy',
  'academy/courses': 'academy-courses',
  'academy/paths': 'academy-paths',
  'academy/about': 'academy-about',
  'academy/register': 'academy-register',
};

const PAGE_TO_PATH: Record<ActivePage, string> = {
  'home': '/',
  'services': '/services',
  'digital-marketing': '/services/digital-marketing',
  'design-branding': '/services/design-branding',
  'software-technology': '/services/software-technology',
  'security-surveillance': '/services/security-surveillance',
  'photography-video': '/services/photography-video',
  'advertising': '/services/advertising',
  'portfolio': '/portfolio',
  'project-detail': '/portfolio',
  'advertising-portfolio': '/advertising-portfolio',
  'about': '/about',
  'process': '/process',
  'contact': '/contact',
  'faq': '/faq',
  'technical-services': '/technical-services',
  'academy': '/academy',
  'academy-courses': '/academy/courses',
  'academy-course-detail': '/academy/courses',
  'academy-paths': '/academy/paths',
  'academy-about': '/academy/about',
  'academy-register': '/academy/register',
  'not-found': '/404',
};

export function App() {
  const { lang } = useLanguage();
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [activeProjectSlug, setActiveProjectSlug] = useState<string>('aqar-el-masryeen');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [activePromoCode, setActivePromoCode] = useState<string>('');

  // Academy routing state (preserved)
  const [selectedCourseSlug, setSelectedCourseSlug] = useState<string>('modern-frontend-development');
  const [catalogInitialCategory, setCatalogInitialCategory] = useState<CourseCategoryId | 'all'>('all');
  const [registerInitialCourseSlug, setRegisterInitialCourseSlug] = useState<string | undefined>(undefined);

  // Resolve URL pathname (clean URLs) + backward-compatible #hash
  const syncFromUrl = useCallback(() => {
    const rawPath = window.location.pathname.replace(/^\/+|\/+$/g, '');
    const rawHash = window.location.hash.replace(/^#/, '');

    // 1. Clean path: /portfolio/<slug>
    if (rawPath.startsWith('portfolio/')) {
      const slug = rawPath.replace('portfolio/', '');
      const found = REAL_PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
      if (found) {
        setActiveProjectSlug(found.slug);
        setActivePage('project-detail');
        return;
      }
      setActivePage('not-found');
      return;
    }

    // 2. Clean path: /academy/courses/<slug>
    if (rawPath.startsWith('academy/courses/')) {
      const slug = rawPath.replace('academy/courses/', '');
      if (slug) {
        setSelectedCourseSlug(slug);
        setActivePage('academy-course-detail');
        return;
      }
    }

    // 3. Direct clean path match
    if (rawPath in PATH_TO_PAGE) {
      // If root path has a legacy #hash, honor it
      if (rawPath === '' && rawHash) {
        if (rawHash.startsWith('academy-course-')) {
          setSelectedCourseSlug(rawHash.replace('academy-course-', ''));
          setActivePage('academy-course-detail');
          return;
        }
        if (rawHash in PAGE_TO_PATH) {
          setActivePage(rawHash as ActivePage);
          return;
        }
      }
      setActivePage(PATH_TO_PAGE[rawPath]);
      return;
    }

    setActivePage('not-found');
  }, []);

  useEffect(() => {
    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('hashchange', syncFromUrl);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('hashchange', syncFromUrl);
    };
  }, [syncFromUrl]);

  // Apply per-route SEO metadata & JSON-LD structured data
  useEffect(() => {
    if (activePage === 'project-detail') {
      const project =
        REAL_PORTFOLIO_PROJECTS.find((p) => p.slug === activeProjectSlug) || REAL_PORTFOLIO_PROJECTS[0];
      const title =
        lang === 'ar'
          ? `${project.nameAr} | معرض أعمال PRO-SETUP`
          : `${project.nameEn} | PRO-SETUP Portfolio`;
      const description = lang === 'ar' ? project.overviewAr : project.overviewEn;
      const path = `/portfolio/${project.slug}`;
      applyRouteSeo('project-detail', lang, {
        title,
        description,
        path,
        schema: {
          '@type': 'CreativeWork',
          '@id': `${SITE_URL}${path}#project`,
          name: lang === 'ar' ? project.nameAr : project.nameEn,
          description,
          url: `${SITE_URL}${path}`,
          sameAs: project.liveUrl,
          creator: { '@id': `${SITE_URL}/#organization` },
          inLanguage: lang === 'ar' ? 'ar-EG' : 'en-US',
        },
      });
      return;
    }

    applyRouteSeo(activePage, lang);
  }, [activePage, activeProjectSlug, lang]);

  const navigateTo = (
    page: ActivePage,
    meta?: { courseSlug?: string; projectSlug?: string; category?: CourseCategoryId | 'all' }
  ) => {
    if (meta?.courseSlug) {
      setSelectedCourseSlug(meta.courseSlug);
      setRegisterInitialCourseSlug(meta.courseSlug);
    }
    if (meta?.projectSlug) {
      setActiveProjectSlug(meta.projectSlug);
    }
    if (meta?.category) {
      setCatalogInitialCategory(meta.category);
    }

    setActivePage(page);

    let nextPath = PAGE_TO_PATH[page] || '/';
    if (page === 'project-detail' && meta?.projectSlug) {
      nextPath = `/portfolio/${meta.projectSlug}`;
    } else if (page === 'academy-course-detail' && meta?.courseSlug) {
      nextPath = `/academy/courses/${meta.courseSlug}`;
    }

    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState({}, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProjectDetail = (slug: string) => {
    navigateTo('project-detail', { projectSlug: slug });
  };

  const handleOpenQuote = (serviceId?: string, promoCode?: string) => {
    setPreselectedService(serviceId);
    if (promoCode) setActivePromoCode(promoCode);
    setIsQuoteModalOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-[#020617] text-slate-100 flex flex-col justify-between selection:bg-blue-600 selection:text-white overflow-x-hidden">
      <BackgroundAtmosphere />
      <ScrollProgress />

      <Navbar
        activePage={activePage}
        onNavigate={navigateTo}
        onOpenQuote={() => handleOpenQuote()}
      />

      <main id="main-content" className="relative z-10 flex-1 pt-20">
        {activePage === 'home' && (
          <>
            {/* 1. Cinematic Agency Hero Section */}
            <AgencyHeroSection
              onExplorePortfolio={() => navigateTo('portfolio')}
              onExploreVideo={() => navigateTo('advertising-portfolio')}
              onOpenQuote={() => handleOpenQuote()}
            />

            {/* 2. Editorial Company Introduction */}
            <EditorialIntroSection onLearnMore={() => navigateTo('about')} />

            {/* 3. Multi-Layered Services Presentation */}
            <CoreServicesGridSection
              onNavigate={navigateTo}
              onOpenQuote={(service) => handleOpenQuote(service)}
            />

            {/* 4. Alternating Cinematic Featured Work */}
            <RealPortfolioShowcase
              compact
              onOpenProject={openProjectDetail}
              onViewAll={() => navigateTo('portfolio')}
            />

            {/* 5. Cinematic Video Showreel */}
            <VideoPortfolioSection
              compact
              onViewAll={() => navigateTo('advertising-portfolio')}
            />

            {/* 6. Security & Surveillance Showcase */}
            <SecurityShowcaseSection
              onOpenQuote={(svc) => handleOpenQuote(svc)}
              onExploreSecurity={() => navigateTo('security-surveillance')}
            />

            {/* 7. 6-Step Process Timeline */}
            <ProcessTimelineSection />

            {/* 8. Verified Technology & Capabilities */}
            <TechCapabilitiesSection />

            {/* 9. Clients & Verified Reviews Policy */}
            <ClientsAndTestimonialsSection onOpenProject={openProjectDetail} />

            {/* 10. Why PRO-SETUP */}
            <WhyChooseUs />

            {/* 11. Contact & Google Maps Location */}
            <LocationAndMapSection />

            {/* 12. Closing CTA */}
            <CtaBanner
              onContactClick={() => navigateTo('contact')}
              onOpenQuote={() => handleOpenQuote()}
            />
          </>
        )}

        {activePage === 'portfolio' && (
          <div className="pb-12">
            <RealPortfolioShowcase onOpenProject={openProjectDetail} />
            <ClientsAndTestimonialsSection onOpenProject={openProjectDetail} />
          </div>
        )}

        {activePage === 'project-detail' && (
          <ProjectDetailPage
            slug={activeProjectSlug}
            onBack={() => navigateTo('portfolio')}
            onSelectProject={openProjectDetail}
            onOpenQuote={(svc) => handleOpenQuote(svc)}
          />
        )}

        {activePage === 'advertising-portfolio' && (
          <div className="pb-12">
            <VideoPortfolioSection />
            <CtaBanner
              onContactClick={() => navigateTo('contact')}
              onOpenQuote={() => handleOpenQuote('إنتاج الفيديو والإعلانات')}
            />
          </div>
        )}

        {activePage === 'services' && (
          <ServicesPage onNavigate={navigateTo} onOpenQuote={handleOpenQuote} />
        )}

        {activePage === 'digital-marketing' && (
          <DigitalMarketingPage onOpenQuote={handleOpenQuote} />
        )}

        {activePage === 'design-branding' && (
          <DesignBrandingPage onOpenQuote={handleOpenQuote} />
        )}

        {activePage === 'software-technology' && (
          <SoftwareTechPage onOpenQuote={handleOpenQuote} />
        )}

        {activePage === 'security-surveillance' && (
          <SecuritySurveillancePage onOpenQuote={handleOpenQuote} />
        )}

        {activePage === 'photography-video' && (
          <PhotographyVideoPage
            onOpenQuote={handleOpenQuote}
            onWatchVideo={() => navigateTo('advertising-portfolio')}
          />
        )}

        {activePage === 'advertising' && (
          <AdvertisingPage onOpenQuote={handleOpenQuote} />
        )}

        {activePage === 'technical-services' && (
          <TechnicalServicesPage
            onOpenQuote={handleOpenQuote}
            onNavigateToAcademy={() => navigateTo('academy')}
          />
        )}

        {activePage === 'academy' && (
          <AcademyLandingPage
            onNavigateToCourses={(cat) => navigateTo('academy-courses', { category: cat as CourseCategoryId })}
            onNavigateToCourseDetail={(slug) => navigateTo('academy-course-detail', { courseSlug: slug })}
            onNavigateToPaths={() => navigateTo('academy-paths')}
            onNavigateToAbout={() => navigateTo('academy-about')}
            onNavigateToRegister={(slug) => {
              if (slug) setRegisterInitialCourseSlug(slug);
              navigateTo('academy-register');
            }}
          />
        )}

        {activePage === 'academy-courses' && (
          <CourseCatalogPage
            initialCategory={catalogInitialCategory}
            onNavigateToCourseDetail={(slug) => navigateTo('academy-course-detail', { courseSlug: slug })}
            onNavigateToRegister={(slug) => {
              if (slug) setRegisterInitialCourseSlug(slug);
              navigateTo('academy-register');
            }}
            onBackToAcademyHome={() => navigateTo('academy')}
          />
        )}

        {activePage === 'academy-course-detail' && (
          <CourseDetailPage
            courseSlug={selectedCourseSlug}
            onNavigateToCourse={(slug) => navigateTo('academy-course-detail', { courseSlug: slug })}
            onNavigateToCatalog={() => navigateTo('academy-courses')}
            onRegisterForCourse={(slug) => {
              setRegisterInitialCourseSlug(slug);
              navigateTo('academy-register');
            }}
          />
        )}

        {activePage === 'academy-paths' && (
          <LearningPathsPage
            onNavigateToCourse={(slug) => navigateTo('academy-course-detail', { courseSlug: slug })}
            onEnrollPath={() => navigateTo('academy-register')}
            onBackToAcademyHome={() => navigateTo('academy')}
          />
        )}

        {activePage === 'academy-about' && (
          <AcademyAboutPage
            onNavigateToCourses={() => navigateTo('academy-courses')}
            onNavigateToRegister={() => navigateTo('academy-register')}
            onBackToAcademyHome={() => navigateTo('academy')}
          />
        )}

        {activePage === 'academy-register' && (
          <AcademyRegisterPage
            initialCourseSlug={registerInitialCourseSlug}
            onNavigateToCatalog={() => navigateTo('academy-courses')}
            onBackToAcademyHome={() => navigateTo('academy')}
          />
        )}

        {activePage === 'about' && (
          <>
            <AboutPage onOpenQuote={() => handleOpenQuote()} />
            <LocationAndMapSection />
          </>
        )}

        {activePage === 'process' && (
          <ProcessPage onOpenQuote={() => handleOpenQuote()} />
        )}

        {activePage === 'contact' && (
          <>
            <ContactPage />
            <LocationAndMapSection />
          </>
        )}

        {activePage === 'faq' && (
          <FaqPage onOpenQuote={() => handleOpenQuote()} />
        )}

        {activePage === 'not-found' && (
          <NotFoundPage onGoHome={() => navigateTo('home')} />
        )}
      </main>

      <FloatingWhatsApp />
      <Footer onNavigate={navigateTo} onOpenQuote={() => handleOpenQuote()} />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onStartSimilar={(title) => {
          setSelectedProject(null);
          handleOpenQuote(title);
        }}
      />

      <VideoPlayerModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
      />

      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        preselectedService={preselectedService}
        initialPromoCode={activePromoCode}
      />
    </div>
  );
}

export default App;
