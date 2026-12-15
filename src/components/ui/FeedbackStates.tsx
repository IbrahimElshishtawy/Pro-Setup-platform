import React from 'react';
import { Loader2, AlertTriangle, Inbox, ExternalLink } from 'lucide-react';
import { useLanguage } from '../../core/i18n/LanguageContext';

export const LoadingState: React.FC<{ message?: string }> = ({ message }) => {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col items-center justify-center gap-3 p-6 text-center">
      <Loader2 className="w-7 h-7 text-cyan-400 animate-spin" />
      <p className="text-xs font-medium text-slate-300">
        {message || t('جاري التحميل...', 'Loading...')}
      </p>
    </div>
  );
};

export const EmptyState: React.FC<{ title?: string; description?: string; onReset?: () => void }> = ({
  title,
  description,
  onReset,
}) => {
  const { t } = useLanguage();
  return (
    <div className="rounded-2xl bg-[#070F20] border border-white/10 p-10 text-center space-y-3">
      <Inbox className="w-8 h-8 text-slate-500 mx-auto" />
      <h3 className="font-display font-bold text-base text-white">
        {title || t('لا توجد عناصر مطابقة', 'No matching items')}
      </h3>
      <p className="text-xs text-slate-400 max-w-md mx-auto">
        {description || t('جرّب اختيار تصنيف آخر لعرض الأعمال المتاحة.', 'Try selecting a different filter to view available work.')}
      </p>
      {onReset && (
        <button
          onClick={onReset}
          className="mt-2 inline-flex items-center px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-colors cursor-pointer"
        >
          {t('عرض الكل', 'Show All')}
        </button>
      )}
    </div>
  );
};

export const ErrorState: React.FC<{
  message?: string;
  externalUrl?: string;
  externalLabel?: string;
}> = ({ message, externalUrl, externalLabel }) => {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col items-center justify-center gap-3 p-6 text-center">
      <AlertTriangle className="w-7 h-7 text-amber-400" />
      <p className="text-xs text-slate-300 max-w-xs">
        {message ||
          t(
            'تعذر تحميل المشغّل المدمج في هذا المتصفح. يمكنك مشاهدة الفيديو مباشرة على المنصة الأصلية.',
            'Embedded player could not load in this browser. Watch the video directly on the original platform.'
          )}
      </p>
      {externalUrl && (
        <a
          href={externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-colors"
        >
          <span>{externalLabel || t('فتح المنشور الأصلي', 'Open Original Post')}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      )}
    </div>
  );
};
