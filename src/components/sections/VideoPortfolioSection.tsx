import React, { useState } from 'react';
import { Film, ArrowLeft, ArrowRight } from 'lucide-react';
import {
  VIDEO_PORTFOLIO_ITEMS,
  VideoPlatform,
} from '../../data/videoPortfolioData';
import { useLanguage } from '../../core/i18n/LanguageContext';
import { VideoCard } from '../ui/VideoCard';
import { EmptyState } from '../ui/FeedbackStates';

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
  const ArrowDir = isArabic ? ArrowLeft : ArrowRight;

  const filtered = VIDEO_PORTFOLIO_ITEMS.filter(
    (item) => platformFilter === 'all' || item.platform === platformFilter
  );

  const visibleItems = compact ? filtered.slice(0, 6) : filtered;

  return (
    <section id="video-portfolio" className="py-20 lg:py-24 relative bg-[#020617] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 text-start">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/25 text-xs font-bold text-cyan-300">
              <Film className="w-3.5 h-3.5" />
              {t('معرض الفيديو والإعلانات', 'Video & Advertising Portfolio')}
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white">
              {t('أعمال التصوير والمونتاج والحملات الإعلانية', 'Commercial Reels & Video Production')}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {t(
                'مختارات من أعمال PRO-SETUP المنشورة على فيسبوك وتيك توك. اضغط على أي بطاقة لتشغيل المشغّل الرسمي أو افتح المنشور مباشرة.',
                'Selected PRO-SETUP productions published on Facebook Reels and TikTok. Click any card to load the official player or open the original post.'
              )}
            </p>
          </div>

          {/* Working Platform Filter Tabs */}
          <div
            role="tablist"
            aria-label={t('تصفية الفيديوهات حسب المنصة', 'Filter videos by platform')}
            className="flex flex-wrap items-center gap-2"
          >
            {(
              [
                { id: 'all', ar: 'جميع الفيديوهات (15)', en: 'All Videos (15)' },
                { id: 'facebook', ar: 'Facebook Reels (5)', en: 'Facebook Reels (5)' },
                { id: 'tiktok', ar: 'TikTok (10)', en: 'TikTok (10)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={platformFilter === tab.id}
                onClick={() => setPlatformFilter(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  platformFilter === tab.id
                    ? 'bg-blue-600 text-white shadow-[0_0_20px_rgba(0,102,255,0.4)]'
                    : 'bg-[#070F20] text-slate-300 border border-white/10 hover:border-cyan-400/40 hover:text-white'
                }`}
              >
                {isArabic ? tab.ar : tab.en}
              </button>
            ))}
          </div>
        </div>

        {/* 3-Column Desktop / 2-Column Tablet / 1-Column Mobile Grid */}
        {visibleItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleItems.map((video, index) => (
              <VideoCard key={video.id} video={video} index={index} />
            ))}
          </div>
        ) : (
          <EmptyState onReset={() => setPlatformFilter('all')} />
        )}

        {compact && onViewAll && (
          <div className="mt-10 flex justify-center">
            <button
              onClick={onViewAll}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 hover:border-cyan-400/40 text-sm font-bold text-white transition-all cursor-pointer"
            >
              <span>{t('عرض معرض الفيديو كاملاً (15 عمل)', 'View All 15 Video Productions')}</span>
              <ArrowDir className="w-4 h-4 text-cyan-400" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
