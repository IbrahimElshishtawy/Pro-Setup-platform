import React from 'react';
import { Home, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../core/i18n/LanguageContext';

interface NotFoundPageProps {
  onGoHome: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onGoHome }) => {
  const { isArabic, t } = useLanguage();
  const ArrowDir = isArabic ? ArrowLeft : ArrowRight;

  return (
    <section className="py-28 px-4 text-center">
      <div className="max-w-lg mx-auto space-y-6">
        <div className="font-display font-black text-7xl text-cyan-400">404</div>
        <h1 className="font-display font-black text-2xl sm:text-3xl text-white">
          {t('الصفحة غير موجودة', 'Page Not Found')}
        </h1>
        <p className="text-sm sm:text-base text-slate-400">
          {t(
            'عذراً، الرابط الذي حاولت الوصول إليه غير متاح. يمكنك العودة إلى الصفحة الرئيسية لشركة PRO-SETUP.',
            'Sorry, the page you requested could not be found. Return to the PRO-SETUP homepage.'
          )}
        </p>
        <button
          onClick={onGoHome}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-colors cursor-pointer"
        >
          <Home className="w-4 h-4" />
          <span>{t('العودة للرئيسية', 'Back to Homepage')}</span>
          <ArrowDir className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};
