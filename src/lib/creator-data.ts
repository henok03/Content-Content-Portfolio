/**
 * CENTRALIZED BILINGUAL CREATOR DATA FILE — LOFTY HARON
 * -----------------------------------------------------------------------------
 * Edit every detail on the portfolio from this single file:
 * - English (en) & Amharic (am) copy
 * - Verified handles, URLs, email, WhatsApp
 * - Screenshot reference follower counts (verify before public launch)
 * - Video thumbnails, descriptions & links
 * - Promotion packages & optional pricing visibility
 *
 * DO NOT translate: Lofty Haron, @loftyharon, @lofty_haron, management@haron.com,
 * +1 (249) 544-2525, The Lofty Show, or social media URLs.
 *
 * IMAGES:
 * Replace placeholder photography by dropping your files inside `/public/images/`
 * and updating the paths below.
 */

export type Language = 'en' | 'am';

export interface LocalizedText {
  en: string;
  am: string;
}

export type PlatformId = 'tiktok' | 'youtube' | 'instagram';

export type ContentCategoryKey =
  | 'all'
  | 'lofty-show'
  | 'interviews'
  | 'conversations'
  | 'entertainment'
  | 'featured';

export interface SocialPlatform {
  id: PlatformId;
  name: string;
  handle: string;
  url: string;
  avatar: string;
  metricLabel: LocalizedText;
  /** Reference count from uploaded screenshots — verify before publishing */
  referenceCount: string;
  secondaryLabel: LocalizedText;
  secondaryValue: LocalizedText;
  contentFocus: LocalizedText;
  verificationNote: LocalizedText;
}

export interface VideoItem {
  id: string;
  title: LocalizedText;
  seriesKey: Exclude<ContentCategoryKey, 'all'>;
  seriesLabel: LocalizedText;
  tagKeys: Exclude<ContentCategoryKey, 'all'>[];
  platform: 'YouTube' | 'TikTok' | 'Instagram';
  duration: string;
  dateLabel: LocalizedText;
  thumbnail: string;
  thumbnailAlt: string;
  url: string;
  description: LocalizedText;
  featured?: boolean;
  /** Set true on paid/promotional videos to display the Sponsored label */
  sponsored?: boolean;
}

export interface SponsoredTikTokVideo {
  id: string;
  brandName: string;
  title: LocalizedText;
  /** Vertical 9:16 thumbnail path inside /public/images/ or verified image URL */
  thumbnail: string;
  thumbnailAlt: string;
  /** Direct TikTok video post URL */
  tiktokUrl: string;
  /** Optional campaign note or date shown cleanly under the title */
  note?: LocalizedText;
}

export interface AboutChapter {
  index: string;
  title: LocalizedText;
  statusNote: LocalizedText;
  body: LocalizedText;
}

export interface PromotionPackage {
  id: string;
  name: LocalizedText;
  platformLabel: string;
  platformPreferenceValue: string;
  promotionTypeValue: string;
  recommended?: boolean;
  /** Keep false until official pricing is confirmed */
  priceVisible: boolean;
  priceLabel: LocalizedText;
  description: LocalizedText;
  includes: LocalizedText[];
}

export const creatorData = {
  seo: {
    siteTitle: 'Lofty Haron — Content Creator, Host & Digital Personality',
    description:
      'Official portfolio, promotion packages, and business inquiries for Ethiopian content creator, host, and digital personality Lofty Haron.',
    siteUrl: 'https://loftyharon.com',
    ogImage: '/images/img.jpg',
    keywords: [
      'Lofty Haron',
      'Ethiopian content creator',
      'The Lofty Show',
      'digital personality Ethiopia',
      'TikTok Ethiopia',
      'YouTube Ethiopia',
      'brand collaborations',
      'promotion packages',
    ],
  },

  brand: {
    name: 'Lofty Haron',
    email: 'management@haron.com',
    whatsappDisplay: '+1 (249) 544-2525',
    whatsappUrl: 'https://wa.me/12495442525',
    heroPortrait: '/images/img1.jpg',
    heroPortraitAlt: 'Editorial studio portrait placeholder for Lofty Haron',
    aboutPhoto: '/images/img.jpg',
    aboutPhotoAlt: 'Broadcast studio host photograph placeholder',
    combinedReferenceReach: '360.7K',
    roleLine: {
      en: 'Content Creator · Host · Digital Personality',
      am: 'የይዘት ፈጣሪ · አቅራቢ · ዲጂታል ስብዕና',
    } satisfies LocalizedText,
    originLabel: {
      en: 'Ethiopian Creator · Global Reach',
      am: 'ኢትዮጵያዊ የይዘት ፈጣሪ · ዓለም አቀፍ ተደራሽነት',
    } satisfies LocalizedText,
    shortIntro: {
      en: 'Host of The Lofty Show and cross-platform digital personality crafting interviews, real conversations, and entertainment across TikTok, YouTube, and Instagram.',
      am: 'የ The Lofty Show አቅራቢ እና በ TikTok፣ YouTube እና Instagram ላይ ቃለ-መጠይቆችን፣ እውነተኛ ውይይቶችን እና መዝናኛዎችን የሚፈጥር ዲጂታል ስብዕና።',
    } satisfies LocalizedText,
    portraitCaption: {
      en: 'Editorial placeholder · Replace with verified shoot in lib/creator-data.ts',
      am: 'ጊዜያዊ ምስል · በ lib/creator-data.ts ውስጥ በእውነተኛ ፎቶ ይቀይሩ',
    } satisfies LocalizedText,
    aboutPhotoCaption: {
      en: 'Loftyharon',
      am: '',
    } satisfies LocalizedText,
    marqueeItems: [
      { en: 'The Lofty Show', am: 'The Lofty Show' },
      { en: 'Interviews', am: 'ቃለ-መጠይቆች' },
      { en: 'Real Conversations', am: 'እውነተኛ ውይይቶች' },
      { en: 'Entertainment', am: 'መዝናኛ' },
      { en: 'Promotion Packages', am: 'የማስታወቂያ ፓኬጆች' },
      
    ] satisfies LocalizedText[],
    quickHighlights: [
      {
        label: { en: 'Reference Reach', am: 'የተጣቀሰ ተደራሽነት' },
        value: '360.7K*',
        note: { en: 'Sum from screenshots · Verify', am: 'ከስክሪንሾቶች ድምር · ያረጋግጡ' },
      },
      {
        label: { en: 'Flagship Series', am: 'ዋና ፕሮግራም' },
        value: 'The Lofty Show',
        note: { en: 'Interviews & conversations', am: 'ቃለ-መጠይቆችና ውይይቶች' },
      },
      {
        label: { en: 'Primary Channels', am: 'ዋና መድረኮች' },
        value: 'TikTok · YouTube · IG',
        note: { en: 'Active social ecosystem', am: 'ንቁ የማህበራዊ ሚዲያ መድረኮች' },
      },
      {
        label: { en: 'Business Desk', am: 'የንግድ ትብብር' },
        value: 'management@haron.com',
        note: { en: 'Open for campaigns', am: 'ለዘመቻዎች ክፍት ነው' },
      },
    ],
  },

  nav: {
    about: { en: 'About', am: 'ስለ እኔ' },
    platforms: { en: 'Platforms', am: 'መድረኮች' },
    content: { en: 'Content', am: 'ይዘቶች' },
    packages: { en: 'Packages', am: 'ፓኬጆች' },
    inquire: { en: 'Inquire', am: 'ያግኙን' },
    workWithMe: { en: 'Work With Me', am: 'ከእኔ ጋር ይስሩ' },
    exploreWork: { en: 'Explore My Work', am: 'ስራዎቼን ይመልከቱ' },
    openMenu: { en: 'Open navigation menu', am: 'ምናሌውን ክፈት' },
    closeMenu: { en: 'Close navigation menu', am: 'ምናሌውን ዝጋ' },
    toggleThemeLight: { en: 'Switch to light mode', am: 'ወደ ብርሃን ገጽታ ቀይር' },
    toggleThemeDark: { en: 'Switch to dark mode', am: 'ወደ ጨለማ ገጽታ ቀይር' },
    switchLangLabel: { en: 'Switch language', am: 'ቋንቋ ቀይር' },
  },

  hero: {
    officialChannels: { en: 'Official Channels', am: 'ይፋዊ መድረኮች' },
    viewMyWork: { en: 'View My Work', am: 'ስራዎቼን ይመልከቱ' },
    bookPromotion: { en: 'Book a Promotion', am: 'ማስታወቂያ ይያዙ' },
    portraitTag: {
      en: 'Host · The Lofty Show',
      am: 'አቅራቢ · The Lofty Show',
    },
    scrollLabel: { en: 'Scroll to explore', am: 'ለማሰስ ወደ ታች ይሂዱ' },
  },

  about: {
    eyebrow: { en: 'About Lofty Haron', am: 'ስለ Lofty Haron' },
 heading: {
  en: 'Entertainment, lifestyle, and real conversations that connect with people.',
  am: 'መዝናኛ፣ የአኗኗር ዘይቤ እና ከሰዎች ጋር የሚገናኙ እውነተኛ ውይይቶች።',
},
    lead: {

    },
    chapters: [
{
        index: '01',
        title: { en: 'Professional Biography', am: 'ሙያዊ የህይወት ታሪክ' },
        statusNote: { en: 'To Be Updated', am: 'በቅርቡ የሚዘመን' },
        body: {
          en: 'This section is reserved for your personal story and professional background. Once you share your journey, passions, and what makes your work unique, we will replace this text with your real biography—tailored to your voice and the audience you want to reach.',
          am: 'ይህ ክፍል ለግል ታሪክዎ እና ለሙያዊ ዳራዎ የተዘጋጀ ነው። ጉዞዎን፣ ፍላጎትዎን እና ስራዎን ልዩ የሚያደርገውን ነገር ሲያጋሩን፣ ይህንን ጽሁፍ በራስዎ ድምጽ እና ለመድረስ በሚፈልጉት ተመልካች ልክ በተዘጋጀ እውነተኛ የህይወት ታሪክዎ እንተካዋለን።',
        },
      },
      {
        index: '02',
        title: { en: 'Content Journey', am: 'የይዘት ፈጠራ ጉዞ' },
        statusNote: { en: 'To Be Updated', am: 'በቅርቡ የሚዘመን' },
        body: {
          en: 'This space is reserved for your milestones and growth story. Once you share how you started, the key moments that shaped your platform, and the projects you are most proud of, we will replace this text with your real journey.',
          am: 'ይህ ቦታ ለስኬት ምዕራፎችዎ እና ለእድገት ታሪክዎ የተዘጋጀ ነው። እንዴት እንደጀመሩ፣ መድረክዎን የቀረጹ ዋና ዋና ጊዜያትን እና በጣም የሚኮሩባቸውን ፕሮጀክቶች ሲያጋሩን፣ ይህንን ጽሁፍ በእውነተኛ ጉዞዎ እንተካዋለን።',
        },
      },
      {
        index: '03',
        title: { en: 'Creative Identity', am: 'የፈጠራ ማንነት' },
        statusNote: { en: 'To Be Updated', am: 'በቅርቡ የሚዘመን' },
        body: {
          en: 'This section will highlight your unique style, tone, and production standards. Share how you connect with your audience and what makes your content stand out, and we will update this space so partner brands immediately understand your creative world.',
          am: 'ይህ ክፍል ልዩ አቀራረብዎን፣ ድምጽዎን እና የምርት ጥራትዎን ያሳያል። ከተመልካቾችዎ ጋር እንዴት እንደሚገናኙ እና ይዘትዎን ልዩ የሚያደርገውን ሲያጋሩን፣ አጋር ብራንዶች የፈጠራ አለምዎን ወዲያውኑ እንዲረዱ ይህንን ቦታ እናዘምነዋለን።',
        },
      },
      {
        index: '04',
        title: { en: 'Host & Digital Personality', am: 'አቅራቢ እና ዲጂታል ስብዕና' },
        statusNote: { en: 'To Be Updated', am: 'በቅርቡ የሚዘመን' },
        body: {
          en: 'This space is set aside for your work in hosting, conversations, and brand collaborations. Once you tell us about your interviews, podcasts, events, or consulting experience, we will replace this text with your exact roles and strengths.',
          am: 'ይህ ቦታ በአቅራቢነት፣ በውይይቶች እና ከብራንዶች ጋር በሚያደርጉት ትብብር ላይ ላለው ስራዎ የተዘጋጀ ነው። ስለ ቃለ-መጠይቆችዎ፣ ፖድካስቶችዎ፣ ዝግጅቶችዎ ወይም የማማከር ልምድዎ ሲነግሩን፣ ይህንን ጽሁፍ በትክክለኛ ሚናዎ እና ጥንካሬዎችዎ እንተካዋለን።',
        },
      },
    ] satisfies AboutChapter[],
  },

  platforms: {
    eyebrow: { en: 'Social Media Portfolio', am: 'የማህበራዊ ሚዲያ ፖርትፎሊዮ' },
    heading: {
      en: 'Three channels built for distinct kinds of attention.',
      am: 'ለተለያዩ የይዘት ዓይነቶች የተገነቡ ሶስት ዋና መድረኮች።',
    },
    disclaimer: {
      en: '*Statistics below are reference values from uploaded screenshots, not guaranteed current counts. Verify and update in lib/creator-data.ts before publishing.',
      am: '*ከታች ያሉት ቁጥሮች ከቀረቡት ስክሪንሾቶች የተወሰዱ የማጣቀሻ መረጃዎች እንጂ ወቅታዊ መረጃ ላይሆኑ ይችላሉ። ከመታተሙ በፊት በ lib/creator-data.ts ውስጥ ያረጋግጡ።',
    },
    visitButton: { en: 'Visit Profile', am: 'ገጹን ይጎብኙ' },
    list: [
     {
        id: 'tiktok',
        name: 'TikTok',
        handle: '@loftyharonvlogs',
        url: 'https://www.tiktok.com/@loftyharonvlogs',
        avatar: '/images/imgtik.jpeg',
        metricLabel: { en: 'Followers', am: 'ተከታዮች' },
        referenceCount: '229.3k',
        secondaryLabel: { en: 'Format', am: 'የይዘት ዓይነት' },
        secondaryValue: { en: 'Lifestyle, storytelling & entertainment', am: 'የአኗኗር ዘይቤ፣ ተረት ተረት እና መዝናኛ' },
        contentFocus: {
          en: 'Placeholder for your TikTok focus. Share your style and top highlights, and we will update this section.',
          am: 'ለቲክቶክ ይዘት ትኩረትዎ ጊዜያዊ ቦታ። አቀራረብዎን እና ዋና ስራዎችዎን ሲያጋሩን ይህንን ክፍል እናዘምነዋለን።',
        },
        verificationNote: {
          en: 'To be updated with your live TikTok stats',
          am: 'በቀጥታ የቲክቶክ መረጃዎ የሚዘመን',
        },
      },
      {
        id: 'youtube',
        name: 'YouTube',
        handle: '@lofty_haron',
        url: 'https://www.youtube.com/@lofty_haron',
        avatar: '/images/imgyt.jpg',
        metricLabel: { en: 'Subscribers', am: 'ሰብስክራይበሮች' },
        referenceCount: '88.6k',
        secondaryLabel: { en: 'Format', am: 'የይዘት ዓይነት' },
        secondaryValue: { en: 'Vlogs, podcasts & shows', am: 'ቪሎጎች፣ ፖድካስቶች እና ፕሮግራሞች' },
        contentFocus: {
          en: 'Placeholder for your YouTube focus. Share your channel details and shows, and we will update this section.',
          am: 'ለዩቲዩብ ይዘት ትኩረትዎ ጊዜያዊ ቦታ። የቻናል ዝርዝሮችዎን እና ፕሮግራሞችዎን ሲያጋሩን ይህንን ክፍል እናዘምነዋለን።',
        },
        verificationNote: {
          en: 'To be updated with your live YouTube stats',
          am: 'በቀጥታ የዩቲዩብ መረጃዎ የሚዘመን',
        },
      },
      {
        id: 'instagram',
        name: 'Instagram',
        handle: '@loftyharon',
        url: 'https://www.instagram.com/loftyharon/',
        avatar: '/images/imginsta.jpg',
        metricLabel: { en: 'Followers', am: 'ተከታዮች' },
        referenceCount: '43.7k',
        secondaryLabel: { en: 'Format', am: 'የይዘት ዓይነት' },
        secondaryValue: { en: 'Reels, stories & brand updates', am: 'ሪልስ፣ ስቶሪዎች እና የብራንድ መረጃዎች' },
        contentFocus: {
          en: 'Placeholder for your Instagram focus. Share your style and updates, and we will update this section.',
          am: 'ለኢንስታግራም ይዘት ትኩረትዎ ጊዜያዊ ቦታ። አቀራረብዎን እና መረጃዎችዎን ሲያጋሩን ይህንን ክፍል እናዘምነዋለን።',
        },
        verificationNote: {
          en: 'To be updated with your live Instagram stats',
          am: 'በቀጥታ የኢንስታግራም መረጃዎ የሚዘመን',
        },
      },
    ] satisfies SocialPlatform[],
  },

  content: {
    eyebrow: { en: 'Featured Videos', am: 'ተመራጭ ቪዲዮዎች' },
    heading: {
      en: 'Shows, interviews, and signature moments.',
      am: 'ፕሮግራሞች፣ ቃለ-መጠይቆች እና ተመራጭ ዝግጅቶች።',
    },
    viewDetails: { en: 'Play / Watch', am: 'አጫውት / ተመልከት' },
    watchOn: { en: 'Watch on', am: 'በዚህ ይመልከቱ' },
    sponsoredLabel: { en: 'Sponsored', am: 'ስፖንሰር የተደረገ' },
    prevSlide: { en: 'Previous videos', am: 'የቀደሙ ቪዲዮዎች' },
    nextSlide: { en: 'Next videos', am: 'ቀጣይ ቪዲዮዎች' },
    goToSlide: { en: 'Go to slide', am: 'ወደ ስላይድ ሂድ' },
    close: { en: 'Close', am: 'ዝጋ' },
    viewMore: { en: 'View More', am: 'ተጨማሪ ይመልከቱ' },
    allShown: {
      en: 'All featured videos are displayed.',
      am: 'ሁሉም ተመራጭ ቪዲዮዎች ታይተዋል።',
    },
    showingCount: {
      en: 'Showing',
      am: 'የሚታዩት',
    },
    ofLabel: {
      en: 'of',
      am: 'ከ',
    },
    videosLabel: {
      en: 'videos',
      am: 'ቪዲዮዎች',
    },
    emptyState: {
      en: 'No videos are listed in this category yet. Add real items in lib/creator-data.ts.',
      am: 'በዚህ ምድብ ውስጥ እስካሁን የተዘረዘረ ቪዲዮ የለም። በ lib/creator-data.ts ውስጥ ያክሉ።',
    },
    categories: [
      { key: 'all', label: { en: 'All', am: 'ሁሉም' } },
      { key: 'lofty-show', label: { en: 'The Lofty Show', am: 'The Lofty Show' } },
      { key: 'interviews', label: { en: 'Interviews', am: 'ቃለ-መጠይቆች' } },
      { key: 'conversations', label: { en: 'Real Conversations', am: 'እውነተኛ ውይይቶች' } },
      { key: 'entertainment', label: { en: 'Entertainment', am: 'መዝናኛ' } },
      { key: 'featured', label: { en: 'Featured', am: 'ተመራጭ' } },
    ] satisfies { key: ContentCategoryKey; label: LocalizedText }[],
    videos: [
      {
        id: 'lofty-show-01',
        title: {
     en: 'The Lofty Show — Adonay Berhane Hailemichael | Ep 1',
          am: 'The Lofty Show — አዶናይ ብርሃኔ ኃይለሚካኤል | ክፍል 1',
        },
        seriesKey: 'conversations',
        seriesLabel: { en: 'Real Conversations', am: 'Real Conversations' },
        tagKeys: ['conversations', 'featured'],
        platform: 'YouTube',
        duration: '00:00',
        dateLabel: { en: 'Date TBD', am: 'ቀን አልተገለጸም' },
        thumbnail: '/images/thu1.jpeg',
        thumbnailAlt: 'Modern talk show studio set placeholder',
        url: 'https://youtu.be/5Tpqz6h67lg?si=dX8abJ1zvpkfy2Vj',
        description: {
          en: 'Replace this thumbnail, title, duration, and URL with a real YouTube episode link (watch?v= links embed and play directly inside the modal).',
          am: 'ይህንን ምስል፣ ርዕስ፣ የቪዲዮ ርዝመት እና ማስፈንጠሪያ በእውነተኛ The Lofty Show የ YouTube ቪዲዮ ይቀይሩ።',
        },
        featured: true,
      },
      {
        id: 'interview-02',
        title: {
          en: 'The Lofty Show : Bambi Habesha (Hanna Giday)',
          am: 'The Lofty Show : Bambi Habesha (Hanna Giday)',
        },
        seriesKey: 'conversations',
        seriesLabel: { en: 'Real Conversations', am: 'Real Conversations' },
        tagKeys: ['conversations', 'featured'],
        platform: 'YouTube',
        duration: '00:00',
        dateLabel: { en: 'Date TBD', am: 'ቀን አልተገለጸም' },
        thumbnail: '/images/thu2.jpeg',
        thumbnailAlt: 'Two hosts during studio interview placeholder',
        url: 'https://youtu.be/iou-MQUWQD0?si=osXWUtP3GRTEu1vD',
        description: {
          en: 'Editable interview slot. Paste the verified YouTube video URL inside lib/creator-data.ts.',
          am: 'ሊቀየር የሚችል የቃለ-መጠይቅ ቦታ። የተረጋገጠውን የ YouTube ቪዲዮ ማስፈንጠሪያ ያስገቡ።',
        },
      },
      {
        id: 'tiktok-entertainment-03',
        title: {
          en: 'የቀን ወጪያቹ ስንት ነው?🤔💰',
          am: 'የቀን ወጪያቹ ስንት ነው?🤔💰',
        },
        seriesKey: 'entertainment',
        seriesLabel: { en: 'Interviews', am: 'Interviews' },
        tagKeys: ['interviews', 'featured'],
        platform: 'TikTok',
        duration: '00:00',
        dateLabel: { en: 'Date TBD', am: 'ቀን አልተገለጸም' },
        thumbnail: '/images/thu4.jpeg',
        thumbnailAlt: 'Blue hour rooftop entertainment photography placeholder',
        url: 'https://www.tiktok.com/@loftyharonvlogs/video/7667088556187258130?is_from_webapp=1&sender_device=pc&web_id=7684698958731527700',
        description: {
          en: 'Editable TikTok highlight slot. Update with the actual TikTok thumbnail and post URL.',
          am: 'ለተመራጭ የ TikTok መዝናኛ ቪዲዮ የተዘጋጀ ቦታ። እውነተኛውን ምስል እና ማስፈንጠሪያ ያስገቡ።',
        },
      },
      {
        id: 'conversations-04',
       title: {
          en: 'MY DREAM APARTMENT HOUSE TOUR',
          am: 'የህልሜ አፓርትመንት የቤት ጉብኝት',
        },
        seriesKey: 'conversations',
        seriesLabel: { en: 'Entertainment', am: 'Entertainment' },
        tagKeys: ['entertainment', 'featured'],
        platform: 'YouTube',
        duration: '00:00',
        dateLabel: { en: 'Date TBD', am: 'ቀን አልተገለጸም' },
        thumbnail: '/images/thu3.jpeg',
        thumbnailAlt: 'Studio microphone and headphones still life placeholder',
        url: 'https://youtu.be/Wshuy4fmaeQ?si=wKLFWuEzcfAqybo_',
        description: {
          en: 'Editable slot for a candid studio discussion or cultural commentary video.',
          am: 'ለጥልቅ የስቱዲዮ ውይይት ወይም ማህበራዊ ርዕስ የተዘጋጀ ቦታ።',
        },
      },
      {
        id: 'lofty-studio-05',
        title: {
          en: 'The Lofty - REAL TALK ',
          am: 'The Lofty - እውነተኛ ውይይት',
        },
        seriesKey: 'lofty-show',
        seriesLabel: { en: 'The Lofty Show', am: 'The Lofty Show' },
        tagKeys: ['lofty-show', 'featured'],
        platform: 'TikTok',
        duration: '00:00',
        dateLabel: { en: 'Date TBD', am: 'ቀን አልተገለጸም' },
        thumbnail: '/images/thu5.jpeg',
        thumbnailAlt: 'Host in modern broadcast studio placeholder',
        url: 'https://www.tiktok.com/@loftyharonvlogs/video/7696070640566127890?is_from_webapp=1&sender_device=pc&web_id=7684698958731527700',
        description: {
          en: 'Editable TikTok clip pulled from a studio episode of The Lofty Show.',
          am: 'ከ The Lofty Show የስቱዲዮ ክፍል የተወሰደ የ TikTok ቅንጥብ ቦታ።',
        },
      },
     
    
    ] satisfies VideoItem[],
  },

  sponsoredTikTok: {
    eyebrow: {
      en: 'Brand Collaborations',
      am: 'የብራንድ ትብብሮች',
    },
    heading: {
      en: 'Sponsored TikTok Videos',
      am: 'ስፖንሰር የተደረጉ የ TikTok ቪዲዮዎች',
    },
    lead: {
      en: 'Paid TikTok campaigns created for partner brands and businesses on @loftyharon.',
      am: 'በ @loftyharon ላይ ለብራንዶች እና ድርጅቶች የተዘጋጁ የክፍያ የ TikTok ማስታወቂያ ቪዲዮዎች።',
    },
    sponsoredBadge: {
      en: 'Sponsored',
      am: 'ስፖንሰር የተደረገ',
    },
    openOnTikTok: {
      en: 'Open on TikTok',
      am: 'በ TikTok ይክፈቱ',
    },
    prevSlide: {
      en: 'Previous sponsored videos',
      am: 'የቀደሙ ስፖንሰር ቪዲዮዎች',
    },
    nextSlide: {
      en: 'Next sponsored videos',
      am: 'ቀጣይ ስፖንሰር ቪዲዮዎች',
    },
    goToSlide: {
      en: 'Go to slide',
      am: 'ወደ ስላይድ ሂድ',
    },
    ofLabel: { en: 'of', am: 'ከ' },
    videosLabel: { en: 'videos', am: 'ቪዲዮዎች' },
    emptyHeading: {
      en: 'No sponsored TikTok videos published yet.',
      am: 'እስካሁን የተለቀቁ ስፖንሰር የተደረጉ የ TikTok ቪዲዮዎች የሉም።',
    },
    emptyBody: {
      en: 'This dedicated showcase stays clean until verified paid campaigns are added. No sample brands or placeholder results are displayed.',
      am: 'ይህ ክፍል የተረጋገጡ የክፍያ ማስታወቂያ ስራዎች እስኪጨመሩ ድረስ ንጹህ ሆኖ ይቆያል። ምንም የሐሰት ብራንዶች ወይም ጊዜያዊ ውጤቶች አይታዩም።',
    },
    emptyCta: {
      en: 'Book a Promotion',
      am: 'ማስታወቂያ ይያዙ',
    },
    visitTikTok: {
      en: 'Visit @loftyharon',
      am: '@loftyharon ን ይጎብኙ',
    },
    /**
     * Add real sponsored TikTok campaigns below. Example structure:
     * {
     *   id: 'campaign-01',
     *   brandName: 'Verified Brand Name',
     *   title: { en: 'Campaign video title', am: 'የዘመቻ ቪዲዮ ርዕስ' },
     *   thumbnail: '/images/your-vertical-9x16-cover.jpg',
     *   thumbnailAlt: 'Vertical TikTok video cover description',
     *   tiktokUrl: 'https://www.tiktok.com/@loftyharon/video/VIDEO_ID',
     * }
     */
    videos: [] as SponsoredTikTokVideo[],
  },

  packages: {
    eyebrow: { en: 'Promotion Packages', am: 'የማስታወቂያ ፓኬጆች' },
    heading: {
      en: 'Clear, structured options for brand campaigns.',
      am: 'ለብራንድ ዘመቻዎች ግልጽ እና የተደራጁ አማራጮች።',
    },
    lead: {
      en: 'Explore the three promotion options below. Pricing stays hidden by default until confirmed.',
      am: 'ከታች ያሉትን ሶስት የማስታወቂያ አማራጮች ይመልከቱ። ዋጋዎች እስኪረጋገጡ ድረስ አይታዩም።',
    },
    recommendedLabel: { en: 'Recommended Option', am: 'ተመራጭ አማራጭ' },
    includesLabel: { en: 'What this package includes', am: 'ፓኬጁ የሚያካትተው' },
    priceHiddenLabel: { en: 'Custom quote on request', am: 'ዋጋ በጥያቄ ይቀርባል' },
    bookButton: { en: 'Book This Package', am: 'ይህንን ፓኬጅ ይያዙ' },
    viewAllButton: { en: 'View All Packages', am: 'ሁሉንም ፓኬጆች ይመልከቱ' },
    showFewerButton: { en: 'Show Fewer Packages', am: 'ዋና ፓኬጆችን ብቻ አሳይ' },
    secondaryHeading: {
      en: 'Additional Packages',
      am: 'ተጨማሪ ፓኬጆች',
    },
    integrityNote: {
      en: 'No performance claims, engagement rates, or unverified past partnerships are invented. Scope, timelines, and rates are confirmed directly via your-email@domain.com.',
      am: 'ምንም ያልተረጋገጡ የውጤት ግምቶች ወይም ያለፉ የብራንድ ታሪኮች አልተፈጠሩም። ዝርዝር ስራዎች፣ ጊዜ እና ዋጋ በቀጥታ በ your-email@domain.com ይረጋገጣሉ።',
    },
    list: [
      {
        id: 'tiktok-short-form',
        name: { en: 'TikTok Short-Form', am: 'TikTok Short-Form' },
        platformLabel: 'TikTok · @loftyharonvlogs',
        platformPreferenceValue: 'tiktok',
        promotionTypeValue: 'TikTok Short-Form',
        priceVisible: false,
        priceLabel: { en: 'TBD', am: 'አልተገለጸም' },
        description: {
          en: 'A native short-form TikTok production tailored around your product, brand, or key campaign message.',
          am: 'ለምርትዎ፣ ብራንድዎ ወይም ዋና መልዕክትዎ ተብሎ የተዘጋጀ አጭር የ TikTok ቪዲዮ።',
        },
        includes: [
          { en: '1 tailored short-form TikTok video', am: '1 ልዩ አጭር የ TikTok ቪዲዮ' },
          { en: 'Creative hook & talking points alignment', am: 'የፈጠራ ሀሳብ እና ቁልፍ መልዕክት ማቀናጀት' },
          { en: 'Caption copy & brand call to action', am: 'መግለጫ ጽሁፍ እና የብራንድ መለያ' },
          { en: 'Concept check prior to publishing', am: 'ከመታተሙ በፊት የመጨረሻ ግምገማ' },
        ],
      },
      {
        id: 'tiktok-instagram',
        name: { en: 'TikTok + Instagram', am: 'TikTok + Instagram' },
        platformLabel: 'TikTok · Instagram',
        platformPreferenceValue: 'multiple',
        promotionTypeValue: 'TikTok + Instagram',
        recommended: true,
        priceVisible: false,
        priceLabel: { en: 'TBD', am: 'አልተገለጸም' },
        description: {
          en: 'Synchronized short-form campaign spanning both primary vertical-video channels for cohesive visibility.',
          am: 'ሁለቱንም ዋና አጫጭር ቪዲዮ መድረኮች በአንድ ጊዜ የሚያዋህድ የተቀናጀ የማስታወቂያ ዘመቻ።',
        },
        includes: [
          { en: '1 dedicated TikTok video + 1 Instagram Reel', am: '1 የ TikTok ቪዲዮ + 1 የ Instagram ሪል' },
          { en: 'Instagram Story sequence with direct link', am: 'የ Instagram Story ተከታታይ ከቀጥተኛ ማስፈንጠሪያ ጋር' },
          { en: 'Unified campaign messaging across channels', am: 'በሁለቱም መድረኮች የተቀናጀ መልዕክት' },
          { en: 'Coordinated release scheduling', am: 'በጋራ የተመረጠ የህትመት ቀን' },
        ],
      },
      {
        id: 'youtube-integrated-ad',
        name: { en: 'YouTube Integrated Ad', am: 'YouTube Integrated Ad' },
        platformLabel: 'YouTube · @loftyharon',
        platformPreferenceValue: 'youtube',
        promotionTypeValue: 'YouTube Integrated Ad',
        priceVisible: false,
        priceLabel: { en: 'TBD', am: 'አልተገለጸም' },
        description: {
          en: 'A natural mid-roll or featured brand segment woven smoothly into an upcoming YouTube episode.',
          am: 'በሚቀጥለው የ YouTube ፕሮግራም ውስጥ በተፈጥሯዊ መንገድ የሚካተት የማስታወቂያ ክፍል።',
        },
        includes: [
          { en: 'Integrated segment inside a scheduled episode', am: 'በተያዘለት ፕሮግራም ውስጥ የተዋሃደ ክፍል' },
          { en: 'Host-read talking points aligned to your brief', am: 'በአቅራቢው የሚነበቡ ቁልፍ የብራንድ መልዕክቶች' },
          { en: 'Clickable link in video description', am: 'በቪዲዮው መግለጫ ውስጥ የሚገኝ ማስፈንጠሪያ' },
          { en: 'Brand safety & tone alignment check', am: 'የብራንድ ደህንነት እና የድምጽ ተስማሚነት ፍተሻ' },
        ],
      },
    ],
  },

  inquiry: {
    eyebrow: { en: 'Promotion Booking', am: 'የማስታወቂያ ቦታ ማስያዝ' },
    heading: {
      en: 'Book a Promotion',
      am: 'ማስታወቂያ ይያዙ',
    },
    leadLine1: {
      en: "Let's work together.",
      am: 'አብረን እንስራ።',
    },
    leadLine2: {
      en: "Fill out the form below and I'll get back to you within 24–48 hours.",
      am: 'ከታች ያለውን ቅጽ ይሙሉ፤ በ 24–48 ሰዓታት ውስጥ እመልስልዎታለሁ።',
    },
    directEmailLabel: { en: 'Business Email', am: 'የንግድ ኢሜይል' },
    whatsappLabel: { en: 'WhatsApp', am: 'WhatsApp' },
    copyButton: { en: 'Copy', am: 'ቅዳ' },
    copiedButton: { en: 'Copied', am: 'ተቀድቷል' },
    fields: {
      nameOrCompany: {
        label: { en: 'Your Name / Company Name', am: 'ስምዎ / የድርጅት ስም' },
        placeholder: { en: 'Enter your name or company name', am: 'ስምዎን ወይም የድርጅትዎን ስም ያስገቡ' },
      },
      phone: {
        label: { en: 'Phone Number (WhatsApp / Telegram)', am: 'ስልክ ቁጥር (WhatsApp / Telegram)' },
        placeholder: { en: '+251 / +1 ...', am: '+251 / +1 ...' },
      },
      email: {
        label: { en: 'Email Address', am: 'ኢሜይል አድራሻ' },
        placeholder: { en: 'you@company.com', am: 'you@company.com' },
      },
      brandName: {
        label: { en: 'Company / Brand Name', am: 'የኩባንያ / የብራንድ ስም' },
        placeholder: { en: 'Enter company or brand name', am: 'የኩባንያ ወይም የብራንድ ስም ያስገቡ' },
      },
      promotionType: {
        label: { en: 'Promotion Type', am: 'የማስታወቂያ ዓይነት' },
        defaultOption: { en: 'Select a package', am: 'ፓኬጅ ይምረጡ' },
        options: [
          'TikTok Only',
          'TikTok Short-Form',
          'TikTok + Instagram',
          'YouTube',
          'YouTube Integrated Ad',
          'YouTube Food Review',
          'TikTok Appearance',
          'Instagram Dedicated Short',
        ],
      },
      whatToPromote: {
        label: { en: 'What Do You Want to Promote?', am: 'ምን ማስተዋወቅ ይፈልጋሉ?' },
        placeholder: {
          en: 'Describe your product, service, brand, or event...',
          am: 'ምርትዎን፣ አገልግሎትዎን፣ ብራንድዎን ወይም ዝግጅትዎን ይግለጹ...',
        },
      },
      releaseDate: {
        label: { en: 'Preferred Release Date (optional)', am: 'የሚመርጡት የመልቀቂያ ቀን (አማራጭ)' },
      },
      contactMethod: {
        label: { en: 'Preferred Contact Method', am: 'የሚመርጡት የመገናኛ ዘዴ' },
        options: [
          { value: 'Email', label: { en: 'Email', am: 'ኢሜይል' } },
          {
            value: 'WhatsApp - using the number above',
            label: {
              en: 'WhatsApp - using the number above',
              am: 'WhatsApp - ከላይ ያለውን ቁጥር በመጠቀም',
            },
          },
          {
            value: 'Telegram - using the number above',
            label: {
              en: 'Telegram - using the number above',
              am: 'Telegram - ከላይ ያለውን ቁጥር በመጠቀም',
            },
          },
        ],
      },
    },
    submitButton: { en: 'Send My Request →', am: 'ጥያቄዬን ላክ →' },
    copyRequestButton: { en: 'Copy Request', am: 'ጥያቄውን ቅዳ' },
    copiedRequestButton: { en: 'Request Copied', am: 'ጥያቄው ተቀድቷል' },
    errors: {
      required: { en: 'This field is required.', am: 'ይህ መረጃ መሞላት አለበት።' },
      invalidEmail: {
        en: 'Please enter a valid email address.',
        am: 'እባክዎ ትክክለኛ የኢሜይል አድራሻ ያስገቡ።',
      },
      selectPackage: {
        en: 'Please select a promotion type.',
        am: 'እባክዎ የማስታወቂያ ዓይነት ይምረጡ።',
      },
      formErrorBanner: {
        en: 'Please review the highlighted fields before sending your request.',
        am: 'እባክዎ ጥያቄዎን ከመላክዎ በፊት የተመለከቱትን ክፍሎች ያረጋግጡ።',
      },
    },
    emailDraftNotice: {
      en: 'Your email app has been opened with this request addressed to management@haron.com. Because this site has no backend mail server, please press Send inside your email app—or click Copy Request to paste and send it manually.',
      am: 'ጥያቄዎ ወደ management@haron.com ተዘጋጅቶ በኢሜይል መተግበሪያዎ ውስጥ ተከፍቷል። ይህ ድረ-ገጽ የጀርባ ኢሜይል ሰርቨር ስለሌለው እባክዎ በኢሜይል መተግበሪያዎ ውስጥ “Send” ይጫኑ፤ ወይም “ጥያቄውን ቅዳ” የሚለውን ተጠቅመው በእጅ ይላኩ።',
    },
    emailFallbackNote: {
      en: 'Requests prepare an email addressed directly to management@haron.com. No unverified server submission is faked.',
      am: 'ጥያቄዎች በቀጥታ ወደ management@haron.com የሚላክ ኢሜይል ያዘጋጃሉ።',
    },
  },

  footer: {
    rights: {
      en: 'All rights reserved.',
      am: 'መብቱ በህግ የተጠበቀ ነው።',
    },
    dataNote: {
      en: '',
      am: '',
    },
    inquiriesLabel: { en: 'Business Inquiries', am: 'የንግድ ጥያቄዎች' },
  },
};
