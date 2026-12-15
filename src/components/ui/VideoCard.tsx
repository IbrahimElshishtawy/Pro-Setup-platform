import React, { useState, useEffect } from 'react';
import { Play, ExternalLink, X, Film } from 'lucide-react';
import { VideoPortfolioItem } from '../../data/videoPortfolioData';
import { COMPANY_INFO } from '../../core/config/constants';
import { useLanguage } from '../../core/i18n/LanguageContext';
import { LoadingState, ErrorState } from './FeedbackStates';

interface VideoCardProps {
  video: VideoPortfolioItem;
  index: number;
}

export const VideoCard: React.FC<VideoCardProps> = ({ video, index }) => {
  const { isArabic, t } = useLanguage();
  const [playerState, setPlayerState] = useState<'poster' | 'loading' | 'ready' | 'error'>('poster');

  const isFacebook = video.platform === 'facebook';
  const title = isArabic ? video.titleAr : video.titleEn;
  const description = isArabic ? video.descriptionAr : video.descriptionEn;

  // Safety timeout: never leave the card permanently loading if an embed is blocked
  useEffect(() => {
    if (playerState !== 'loading') return;
    const timer = setTimeout(() => {
      setPlayerState((prev) => (prev === 'loading' ? 'error' : prev));
    }, 9000);
    return () => clearTimeout(timer);
  }, [playerState]);

  const handlePlay = () => setPlayerState('loading');
  const handleClose = () => setPlayerState('poster');

  return (
    <article className="group rounded-2xl bg-[#070F20] border border-white/[0.08] hover:border-cyan-400/40 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-[0_12px_32px_rgba(0,0,0,0.45)]">
      {/* 16:9 Media Preview / Official Player Area */}
      <div className="relative aspect-video w-full bg-[#040916] overflow-hidden border-b border-white/[0.08]">
        {playerState === 'poster' && (
          <div
            onClick={handlePlay}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handlePlay();
              }
            }}
            aria-label={`${t('تشغيل الفيديو:', 'Play video:')} ${title}`}
            className="relative w-full h-full cursor-pointer select-none overflow-hidden"
          >
            {/* Studio Branded Backdrop (Never an empty black rectangle) */}
            <div
              className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
              style={{
                background: isFacebook
                  ? 'radial-gradient(circle at 25% 20%, rgba(0, 102, 255, 0.35), transparent 55%), radial-gradient(circle at 80% 85%, rgba(0, 210, 255, 0.22), transparent 55%), linear-gradient(135deg, #09152E 0%, #040916 100%)'
                  : 'radial-gradient(circle at 25% 20%, rgba(236, 72, 153, 0.28), transparent 55%), radial-gradient(circle at 80% 85%, rgba(0, 210, 255, 0.26), transparent 55%), linear-gradient(135deg, #0D1226 0%, #040916 100%)',
              }}
            />

            {/* Subtle Architectural Grid Overlay */}
            <div
              className="absolute inset-0 opacity-[0.14]"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.18) 1px, transparent 1px)',
                backgroundSize: '28px 28px',
              }}
              aria-hidden="true"
            />

            {/* Top Bar: Platform Badge + PRO-SETUP Brand Watermark */}
            <div className="relative z-10 flex items-center justify-between p-3.5">
              <span
                className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full backdrop-blur-md border ${
                  isFacebook
                    ? 'bg-blue-600/25 text-blue-200 border-blue-400/40'
                    : 'bg-pink-500/20 text-pink-200 border-pink-400/40'
                }`}
              >
                <Film className="w-3 h-3" />
                <span>{isFacebook ? 'Facebook Reels' : 'TikTok'}</span>
              </span>

              <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-[#020617]/75 border border-white/10 backdrop-blur-md">
                <img
                  src={COMPANY_INFO.logoPath}
                  alt="PRO-SETUP"
                  width={20}
                  height={20}
                  loading="lazy"
                  className="h-4 w-auto object-contain"
                />
                <span className="text-[10px] font-mono font-bold text-slate-300">
                  #{String(index + 1).padStart(2, '0')}
                </span>
              </div>
            </div>

            {/* Centered Play Button */}
            <div className="absolute inset-0 z-10 flex items-center justify-center">
              <span className="w-14 h-14 rounded-full bg-blue-600/95 group-hover:bg-cyan-500 text-white flex items-center justify-center shadow-[0_0_30px_rgba(0,102,255,0.55)] ring-4 ring-white/15 transition-all duration-300 group-hover:scale-110">
                <Play className="w-6 h-6 fill-white ms-0.5" />
              </span>
            </div>

            {/* Bottom Poster Caption Strip */}
            <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#020617] via-[#020617]/85 to-transparent px-4 pb-3 pt-8 text-start">
              <div className="flex items-center justify-between gap-2 text-[11px] text-cyan-300/90 font-mono">
                <span className="truncate">{video.accountLabel}</span>
                <span className="shrink-0 text-slate-300">
                  {t('اضغط للتشغيل', 'Click to play')}
                </span>
              </div>
            </div>
          </div>
        )}

        {(playerState === 'loading' || playerState === 'ready') && (
          <div className="relative w-full h-full bg-[#020617]">
            {playerState === 'loading' && (
              <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#020617]/90">
                <LoadingState message={t('جاري تحميل مشغّل الفيديو الرسمي...', 'Loading official video player...')} />
              </div>
            )}

            <button
              onClick={handleClose}
              aria-label={t('إغلاق المشغّل', 'Close player')}
              className="absolute top-2.5 end-2.5 z-30 w-8 h-8 rounded-full bg-[#020617]/85 hover:bg-red-600 text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <iframe
              src={video.embedUrl}
              title={title}
              className="w-full h-full border-0"
              loading="lazy"
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              allowFullScreen
              onLoad={() => setPlayerState('ready')}
              onError={() => setPlayerState('error')}
            />
          </div>
        )}

        {playerState === 'error' && (
          <div className="relative w-full h-full flex items-center justify-center bg-[#040916]">
            <button
              onClick={handleClose}
              aria-label={t('العودة للمعاينة', 'Back to preview')}
              className="absolute top-2.5 end-2.5 z-20 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <ErrorState externalUrl={video.shortUrl} />
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4 text-start">
        <div className="space-y-1.5">
          <h3 className="font-display font-bold text-base text-white leading-snug line-clamp-2 group-hover:text-cyan-300 transition-colors">
            {title}
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">{description}</p>
        </div>

        <div className="pt-3 border-t border-white/[0.07] flex items-center justify-between gap-2">
          {playerState === 'poster' ? (
            <button
              onClick={handlePlay}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{t('تشغيل المعاينة', 'Play Preview')}</span>
            </button>
          ) : (
            <button
              onClick={handleClose}
              className="text-xs font-semibold text-slate-400 hover:text-white cursor-pointer"
            >
              {t('إيقاف المعاينة', 'Close Player')}
            </button>
          )}

          <a
            href={video.shortUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 hover:text-cyan-300 transition-colors"
          >
            <span>{t('المنشور الأصلي', 'Original Post')}</span>
            <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
          </a>
        </div>
      </div>
    </article>
  );
};
