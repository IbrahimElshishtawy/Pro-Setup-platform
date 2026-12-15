import React, { useState } from 'react';
import { Play, ExternalLink, Film, Sparkles } from 'lucide-react';
import {
  VIDEO_PORTFOLIO_ITEMS,
  VideoCategory,
  VideoPlatform,
  VideoPortfolioItem,
} from '../../data/videoPortfolioData';
import { useLanguage } from '../../core/i18n/LanguageContext';

interface VideoPortfolioSectionProps {
  compact?: boolean;
  onViewAll?: () => void;
}

export const VideoPortfolioSection: React.FC<VideoPortfolioSectionProps> = ({
  compact = false,
  onViewAll,
}) => {
  const { isArabic, t } = useLanguage();
  const [platformFilter, setPlatformFilter] = useState<'all' | VideoPlatform>('all');
  const [categoryFilter, setCategoryFilter] = useState<VideoCategory>('all');
  const [loadedEmbeds, setLoadedEmbeds] = useState<Record<string, boolean>>({});

  const filtered = VIDEO_PORTFOLIO_ITEMS.filter((item) => {
    const matchPlatform = platformFilter === 'all' || item.platform === platformFilter;
    const matchCategory = categoryFilter === 'all' || item.category === categoryFilter;
    return matchPlatform && matchCategory;
  });

  const visibleItems = compact ? filtered.slice(0, 6) : filtered;

  const activateEmbed = (id: string) => {
    setLoadedEmbeds((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="video-portfolio" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 text-start">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/25 text-xs font-bold text-cyan-300">
              <Film className="w-3.5 h-3.5" />
              {t('معرض الإنتاج المرئي والإعلانات', 'Video & Advertising Portfolio')}
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white">
              {t('أعمال الفيديو والمونتاج الإعلاني', 'Promotional Videos & Social Campaigns')}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {t(
                'مجموعة من أعمال PRO-SETUP الحقيقية في التصوير الاحترافي، المونتاج، وفيديوهات الريلز وتيك توك. اضغط لتشغيل المعاينة المدمجة أو افتح المنشور الأصلي مباشرة.',
                'Real promotional reels and TikTok productions by PRO-SETUP. Click any card to lazy-load the official platform player or open the original post directly.'
              )}
            </p>
          </div>

          {/* Platform Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', ar: 'الكل (15)', en: 'All (15)' },
                { id: 'facebook', ar: 'Facebook Reels (5)', en: 'Facebook Reels (5)' },
                { id: 'tiktok', ar: 'TikTok (10)', en: 'TikTok (10)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setPlatformFilter(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  platformFilter === tab.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-white/[0.05] text-slate-300 border border-white/10 hover:bg-white/[0.1]'
                }`}
              >
                {isArabic ? tab.ar : tab.en}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {(
            [
              { id: 'all', ar: 'جميع التصنيفات', en: 'All Categories' },
              { id: 'promotional', ar: 'حملات إعلانية', en: 'Promotional' },
              { id: 'production', ar: 'تصوير وإنتاج مرئي', en: 'Production' },
              { id: 'reels', ar: 'ريلز ومونتاج سريع', en: 'Reels & Montage' },
            ] as const
          ).map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoryFilter(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                categoryFilter === cat.id
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
                  : 'bg-white/[0.03] text-slate-400 border border-white/[0.08] hover:text-white'
              }`}
            >
              {isArabic ? cat.ar : cat.en}
            </button>
          ))}
        </div>

        {/* Video Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((video: VideoPortfolioItem) => {
            const isLoaded = Boolean(loadedEmbeds[video.id]);
            const isFacebook = video.platform === 'facebook';

            return (
              <article
                key={video.id}
                className="rounded-3xl bg-[#081021]/90 border border-white/10 hover:border-cyan-400/35 overflow-hidden flex flex-col justify-between transition-all shadow-lg"
              >
                {/* Lazy-Loaded Official Embed Area */}
                <div className="relative aspect-[9/13] sm:aspect-[4/5] bg-[#040814] border-b border-white/[0.08] overflow-hidden">
                  {isLoaded ? (
                    <iframe
                      src={video.embedUrl}
                      title={isArabic ? video.titleAr : video.titleEn}
                      className="w-full h-full border-0"
                      loading="lazy"
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  ) : (
                    <div className="w-full h-full p-6 flex flex-col justify-between bg-[radial-gradient(circle_at_top,rgba(0,102,255,0.22),transparent_65%)]">
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-[11px] font-bold px-3 py-1 rounded-full border ${
                            isFacebook
                              ? 'bg-blue-500/20 text-blue-300 border-blue-400/30'
                              : 'bg-pink-500/15 text-pink-300 border-pink-400/30'
                          }`}
                        >
                          {isFacebook ? 'Facebook Reels' : 'TikTok'}
                        </span>
                        <span className="text-[11px] font-mono text-slate-400">{video.accountLabel}</span>
                      </div>

                      <div className="flex flex-col items-center text-center gap-4 my-auto">
                        <button
                          onClick={() => activateEmbed(video.id)}
                          className="w-16 h-16 rounded-full bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center shadow-[0_0_30px_rgba(0,102,255,0.5)] transition-transform hover:scale-105 cursor-pointer"
                          aria-label={t('تشغيل الفيديو المدمج', 'Load embedded video')}
                        >
                          <Play className="w-7 h-7 fill-white ms-0.5" />
                        </button>
                        <span className="text-xs text-slate-300 font-medium">
                          {t('اضغط لتحميل المشغّل الرسمي', 'Click to load official player')}
                        </span>
                      </div>

                      <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
                        <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{t('تحميل كسول لأفضل سرعة على الجوال', 'Lazy-loaded for fast mobile performance')}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Metadata & Direct Original Post Link */}
                <div className="p-5 space-y-3 text-start flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <h3 className="font-display font-bold text-base text-white leading-snug">
                      {isArabic ? video.titleAr : video.titleEn}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {isArabic ? video.descriptionAr : video.descriptionEn}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
                    {!isLoaded && (
                      <button
                        onClick={() => activateEmbed(video.id)}
                        className="text-xs font-bold text-cyan-400 hover:text-cyan-300 cursor-pointer"
                      >
                        {t('تشغيل هنا', 'Play Embed')}
                      </button>
                    )}
                    <a
                      href={video.shortUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 hover:text-white ms-auto"
                    >
                      <span>{t('فتح المنشور الأصلي', 'Open Original Post')}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {compact && onViewAll && (
          <div className="mt-10 text-center">
            <button
              onClick={onViewAll}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-sm font-bold text-white transition-colors cursor-pointer"
            >
              <span>{t('عرض جميع أعمال الفيديو والإعلانات (15)', 'View All 15 Video Productions')}</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
