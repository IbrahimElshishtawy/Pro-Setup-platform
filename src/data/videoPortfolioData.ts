export type VideoPlatform = 'facebook' | 'tiktok';
export type VideoCategory = 'all' | 'promotional' | 'production' | 'reels';

export interface VideoPortfolioItem {
  id: string;
  platform: VideoPlatform;
  category: Exclude<VideoCategory, 'all'>;
  shortUrl: string;
  canonicalUrl: string;
  embedUrl: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  accountLabel: string;
}

export const VIDEO_PORTFOLIO_ITEMS: VideoPortfolioItem[] = [
  // === FACEBOOK REELS (5 Verified URLs) ===
  {
    id: 'fb-reel-1',
    platform: 'facebook',
    category: 'production',
    shortUrl: 'https://www.facebook.com/share/r/1AMqtTi9Tx/',
    canonicalUrl: 'https://www.facebook.com/reel/1495315455856894/',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1495315455856894%2F&show_text=false&width=360',
    titleAr: 'تصوير الافتتاحات والبودكاست والمشروعات في المحلة الكبرى',
    titleEn: 'Event Openings, Podcasts & Commercial Filming in El Mahalla El Kubra',
    descriptionAr:
      'عرض لأعمال PRO-SETUP في التصوير الاحترافي، صناعة المحتوى، تصوير الافتتاحات والفعاليات والبودكاست داخل المحلة الكبرى.',
    descriptionEn:
      'Showcase of PRO-SETUP commercial filming, event openings, podcasts, and promotional content production in El Mahalla El Kubra.',
    accountLabel: 'ProSetup • Facebook Reels',
  },
  {
    id: 'fb-reel-2',
    platform: 'facebook',
    category: 'promotional',
    shortUrl: 'https://www.facebook.com/share/r/1dqejxCcn4/',
    canonicalUrl: 'https://www.facebook.com/reel/2143474769590115/',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F2143474769590115%2F&show_text=false&width=360',
    titleAr: 'حلول PRO-SETUP للأعمال والتطوير الرقمي في المحلة الكبرى والغربية',
    titleEn: 'PRO-SETUP Business & Digital Solutions Campaign — Gharbia, Egypt',
    descriptionAr:
      'فيديو تعريفي وترويجي لخدمات PRO-SETUP في البرمجة، التسويق الرقمي، وتطوير الأعمال في المحلة الكبرى والغربية.',
    descriptionEn:
      'Promotional reel highlighting PRO-SETUP digital marketing, software, and business development services in El Mahalla El Kubra.',
    accountLabel: 'ProSetup • Facebook Reels',
  },
  {
    id: 'fb-reel-3',
    platform: 'facebook',
    category: 'reels',
    shortUrl: 'https://www.facebook.com/share/r/1G8VvJtGQj/',
    canonicalUrl: 'https://www.facebook.com/reel/1188590967081482/',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1188590967081482%2F&show_text=false&width=360',
    titleAr: 'انتظرونا في كل جديد — حملة PRO-SETUP الترويجية',
    titleEn: 'Stay Tuned for What’s Next — PRO-SETUP Teaser Reel',
    descriptionAr: 'مقطع ريلز ترويجي من إنتاج ومونتاج فريق PRO-SETUP على فيسبوك.',
    descriptionEn: 'Promotional teaser reel produced and edited by the PRO-SETUP media team on Facebook.',
    accountLabel: 'ProSetup • Facebook Reels',
  },
  {
    id: 'fb-reel-4',
    platform: 'facebook',
    category: 'reels',
    shortUrl: 'https://www.facebook.com/share/r/1EH3iy5DY4/',
    canonicalUrl: 'https://www.facebook.com/reel/2012816479685783/',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F2012816479685783%2F&show_text=false&width=360',
    titleAr: 'إنتاج ريلز إعلاني — PRO-SETUP',
    titleEn: 'Commercial Reel Production — PRO-SETUP',
    descriptionAr: 'مقطع ريلز إعلاني منشور على صفحة PRO-SETUP الرسمية على فيسبوك.',
    descriptionEn: 'Commercial video reel published on the official PRO-SETUP Facebook page.',
    accountLabel: 'ProSetup • Facebook Reels',
  },
  {
    id: 'fb-reel-5',
    platform: 'facebook',
    category: 'reels',
    shortUrl: 'https://www.facebook.com/share/r/19kvmMgREE/',
    canonicalUrl: 'https://www.facebook.com/reel/1386320380127754/',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1386320380127754%2F&show_text=false&width=360',
    titleAr: 'مونتاج وإنتاج محتوى ريلز — PRO-SETUP',
    titleEn: 'Montage & Short-Form Video Production — PRO-SETUP',
    descriptionAr: 'مقطع ريلز من أعمال التصوير والمونتاج لفريق PRO-SETUP على فيسبوك.',
    descriptionEn: 'Short-form promotional montage produced by PRO-SETUP on Facebook Reels.',
    accountLabel: 'ProSetup • Facebook Reels',
  },

  // === TIKTOK VIDEOS (10 Verified URLs on @prosetup5) ===
  {
    id: 'tt-1',
    platform: 'tiktok',
    category: 'promotional',
    shortUrl: 'https://vt.tiktok.com/ZSGfQ6XUY/',
    canonicalUrl: 'https://www.tiktok.com/@prosetup5/video/7719150941454273810',
    embedUrl: 'https://www.tiktok.com/embed/v2/7719150941454273810',
    titleAr: 'فيديو إعلاني ومونتاج تيك توك #1',
    titleEn: 'TikTok Commercial Campaign #1',
    descriptionAr: 'محتوى فيديو ترويجي منشور على الحساب الرسمي @prosetup5 على تيك توك.',
    descriptionEn: 'Promotional video content published on the official @prosetup5 TikTok channel.',
    accountLabel: '@prosetup5 • TikTok',
  },
  {
    id: 'tt-2',
    platform: 'tiktok',
    category: 'promotional',
    shortUrl: 'https://vt.tiktok.com/ZSGfQLSUB/',
    canonicalUrl: 'https://www.tiktok.com/@prosetup5/video/7719147808032443666',
    embedUrl: 'https://www.tiktok.com/embed/v2/7719147808032443666',
    titleAr: 'فيديو إعلاني ومونتاج تيك توك #2',
    titleEn: 'TikTok Commercial Campaign #2',
    descriptionAr: 'إنتاج ومونتاج فيديو قصير منشور على @prosetup5 على تيك توك.',
    descriptionEn: 'Short-form video edit published on @prosetup5 on TikTok.',
    accountLabel: '@prosetup5 • TikTok',
  },
  {
    id: 'tt-3',
    platform: 'tiktok',
    category: 'production',
    shortUrl: 'https://vt.tiktok.com/ZSGfQdS3o/',
    canonicalUrl: 'https://www.tiktok.com/@prosetup5/video/7718853165994953992',
    embedUrl: 'https://www.tiktok.com/embed/v2/7718853165994953992',
    titleAr: 'تصوير ومونتاج ترويجي #3',
    titleEn: 'Promotional Filming & Montage #3',
    descriptionAr: 'عمل مرئي من إنتاج فريق PRO-SETUP منشور على تيك توك.',
    descriptionEn: 'Visual production piece by PRO-SETUP published on TikTok.',
    accountLabel: '@prosetup5 • TikTok',
  },
  {
    id: 'tt-4',
    platform: 'tiktok',
    category: 'production',
    shortUrl: 'https://vt.tiktok.com/ZSGfQdfwd/',
    canonicalUrl: 'https://www.tiktok.com/@prosetup5/video/7718852248314334471',
    embedUrl: 'https://www.tiktok.com/embed/v2/7718852248314334471',
    titleAr: 'تصوير ومونتاج ترويجي #4',
    titleEn: 'Promotional Filming & Montage #4',
    descriptionAr: 'فيديو إعلاني قصير من إنتاج PRO-SETUP على تيك توك.',
    descriptionEn: 'Short commercial video produced by PRO-SETUP on TikTok.',
    accountLabel: '@prosetup5 • TikTok',
  },
  {
    id: 'tt-5',
    platform: 'tiktok',
    category: 'reels',
    shortUrl: 'https://vt.tiktok.com/ZSGfQHFjH/',
    canonicalUrl: 'https://www.tiktok.com/@prosetup5/video/7718803210424651026',
    embedUrl: 'https://www.tiktok.com/embed/v2/7718803210424651026',
    titleAr: 'محتوى فيديو قصير #5',
    titleEn: 'Short-Form Video Reel #5',
    descriptionAr: 'مقطع فيديو منشور على الحساب الرسمي @prosetup5 على تيك توك.',
    descriptionEn: 'Short-form video reel published on @prosetup5 on TikTok.',
    accountLabel: '@prosetup5 • TikTok',
  },
  {
    id: 'tt-6',
    platform: 'tiktok',
    category: 'reels',
    shortUrl: 'https://vt.tiktok.com/ZSGfQmVNg/',
    canonicalUrl: 'https://www.tiktok.com/@prosetup5/video/7718125134388808968',
    embedUrl: 'https://www.tiktok.com/embed/v2/7718125134388808968',
    titleAr: 'محتوى فيديو قصير #6',
    titleEn: 'Short-Form Video Reel #6',
    descriptionAr: 'مقطع فيديو منشور على الحساب الرسمي @prosetup5 على تيك توك.',
    descriptionEn: 'Short-form video reel published on @prosetup5 on TikTok.',
    accountLabel: '@prosetup5 • TikTok',
  },
  {
    id: 'tt-7',
    platform: 'tiktok',
    category: 'promotional',
    shortUrl: 'https://vt.tiktok.com/ZSGfQxRDF/',
    canonicalUrl: 'https://www.tiktok.com/@prosetup5/video/7718108155749633288',
    embedUrl: 'https://www.tiktok.com/embed/v2/7718108155749633288',
    titleAr: 'حملة إعلانية على تيك توك #7',
    titleEn: 'TikTok Advertising Clip #7',
    descriptionAr: 'إنتاج ومونتاج فيديو دعائي على @prosetup5.',
    descriptionEn: 'Advertising video production and edit on @prosetup5.',
    accountLabel: '@prosetup5 • TikTok',
  },
  {
    id: 'tt-8',
    platform: 'tiktok',
    category: 'production',
    shortUrl: 'https://vt.tiktok.com/ZSGfQcYCg/',
    canonicalUrl: 'https://www.tiktok.com/@prosetup5/video/7715874905274846471',
    embedUrl: 'https://www.tiktok.com/embed/v2/7715874905274846471',
    titleAr: 'إنتاج مرئي ومونتاج #8',
    titleEn: 'Visual Production & Edit #8',
    descriptionAr: 'فيديو من أعمال التصوير والمونتاج لفريق PRO-SETUP على تيك توك.',
    descriptionEn: 'Filming and montage showcase by PRO-SETUP on TikTok.',
    accountLabel: '@prosetup5 • TikTok',
  },
  {
    id: 'tt-9',
    platform: 'tiktok',
    category: 'reels',
    shortUrl: 'https://vt.tiktok.com/ZSGfQQTjc/',
    canonicalUrl: 'https://www.tiktok.com/@prosetup5/video/7712521886801923335',
    embedUrl: 'https://www.tiktok.com/embed/v2/7712521886801923335',
    titleAr: 'مقطع ريلز ترويجي #9',
    titleEn: 'Promotional Reel #9',
    descriptionAr: 'محتوى مرئي منشور على الحساب الرسمي @prosetup5.',
    descriptionEn: 'Promotional visual content published on @prosetup5.',
    accountLabel: '@prosetup5 • TikTok',
  },
  {
    id: 'tt-10',
    platform: 'tiktok',
    category: 'promotional',
    shortUrl: 'https://vt.tiktok.com/ZSGfQ7e4G/',
    canonicalUrl: 'https://www.tiktok.com/@prosetup5/video/7709576368647900424',
    embedUrl: 'https://www.tiktok.com/embed/v2/7709576368647900424',
    titleAr: 'فيديو تعريفي وإعلاني #10',
    titleEn: 'Brand & Advertising Video #10',
    descriptionAr: 'محتوى إعلاني منشور على الحساب الرسمي @prosetup5 على تيك توك.',
    descriptionEn: 'Advertising video published on the official @prosetup5 TikTok account.',
    accountLabel: '@prosetup5 • TikTok',
  },
];
