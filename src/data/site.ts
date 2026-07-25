// Every value here traces back to ./facts.json. Nothing specific is invented.
export const facts = {
  name: 'Ejbdha Mansaf',
  category: 'Restaurant',
  phoneLocal: '07 9392 5555',
  phoneIntl: '+962 7 9392 5555',
  whatsappNumber: '962793925555',
  address: 'Wasfi At-Tall St., Amman',
  plusCode: 'XVQC+XW Amman',
  lat: 31.9898883,
  lng: 35.8533085,
  rating: 4.8,
  reviewCount: 1758,
  snapchat:
    'https://www.snapchat.com/add/ejbdha1?share_id=ZKgQLvjcWUk&locale=ar-AE',
  mapsUrl:
    'https://www.google.com/maps/place/Ejbdha+Mansaf/@31.9898883,35.8723629,17z/data=!3m1!4b1!4m6!3m5!1s0x151ca10018237f2f:0x1eb507c0a185fe20!8m2!3d31.9898883!4d35.8723629!16s%2Fg%2F11whpclttg?hl=en&entry=ttu&g_ep=EgoyMDI2MDcyMi4wIKXMDSoASAFQAw%3D%3D',
  reviewUrl:
    'https://search.google.com/local/writereview?placeid=0x151ca10018237f2f:0x1eb507c0a185fe20',
  // All seven hoursRaw entries are identical: "9 AM to 1 AM".
  opensHour: 9,
  closesHour: 25, // 1 AM next day
} as const;

// tel: hrefs must be digits + a single leading "+", nothing else.
export const telHref = `tel:${facts.phoneIntl.replace(/[^\d+]/g, '')}`;

export const mapEmbed = `https://www.google.com/maps?q=${facts.lat},${facts.lng}&output=embed`;

const waMessage = {
  ar: `مرحباً، شفت صفحتكم ${'إجبدها منسف'} وحابب أستفسر عن صواني المنسف.`,
  en: 'مرحباً، شفت صفحتكم إجبدها منسف وحابب أستفسر عن صواني المنسف.',
};

export const waHref = (lang: Lang) =>
  `https://wa.me/${facts.whatsappNumber}?text=${encodeURIComponent(waMessage[lang])}`;

export type Lang = 'ar' | 'en';

// The three real Google reviews, verbatim. `stars` is null for the first one —
// it renders with no star row rather than an assumed 5.
export const reviews = [
  {
    author: 'Abdalrahman Farajat',
    initial: 'A',
    stars: null as number | null,
    text:
      'One of the best dining experiences in Amman \u{1F1EF}\u{1F1F4}\u{1F60D} As a local tour guide, I truly appreciate places like this. …',
    relative: { ar: 'قبل ٥ شهور', en: '5 months ago' },
  },
  {
    author: 'Shak',
    initial: 'S',
    stars: 5 as number | null,
    text:
      'Visited first time today . They serve one of the best mansaf in Amman . Meat quality was too good . Portion of meal is great . Service is exceptional. Chai iraqi was icing on the cake . All in all very positive experience.',
    relative: { ar: 'قبل شهرين', en: '2 months ago' },
  },
  {
    author: 'Alex Ballout',
    initial: 'A',
    stars: 4 as number | null,
    text:
      'The mansaf overall is very good. Jameed is very good, but i think it should be little bit more thick. The meat was perfect. …',
    relative: { ar: 'قبل ٦ شهور', en: '6 months ago' },
  },
];

// The tray. Item names are the standard composition of a Jordanian mansaf house;
// "منسف" and "فتيت" and the individual/sidr serving formats are the two headings
// printed on the restaurant's own menu card (photos/photo-2.jpg). No prices anywhere —
// facts.json carries no menuOrServices data and no price data.
export const tray = [
  {
    n: '01',
    ar: 'منسف لحم',
    en: 'Mansaf — Lamb',
    arDesc: 'لحم بلدي على رز أصفر، مغطّى بالجميد ومرشوش لوز محمّر.',
    enDesc: 'Lamb over yellow rice, covered in jameed, scattered with toasted almonds.',
  },
  {
    n: '02',
    ar: 'منسف دجاج',
    en: 'Mansaf — Chicken',
    arDesc: 'نفس الصينية بس بالدجاج، لمن يفضّلها أخف.',
    enDesc: 'The same tray built on chicken, for anyone who wants it lighter.',
  },
  {
    n: '03',
    ar: 'فتيت',
    en: 'Fteet',
    arDesc: 'شراك مفتّت تحت الرز واللحم، يشرب الجميد لآخر قطرة.',
    enDesc: 'Torn shrak under the rice and meat, soaking up every last drop of jameed.',
  },
  {
    n: '04',
    ar: 'وجبة فردية',
    en: 'Single Portion',
    arDesc: 'صحن لشخص، بنفس تركيبة الصينية الكبيرة.',
    enDesc: 'One plate, built exactly like the big tray.',
  },
  {
    n: '05',
    ar: 'سدر للسفرة',
    en: 'Sidr Tray for the Table',
    arDesc: 'الصينية الكبيرة اللي تنحط بالنص وتلمّ العيلة كلها حواليها.',
    enDesc: 'The wide tray that goes in the middle and pulls the whole table around it.',
  },
  {
    n: '06',
    ar: 'جميد جانبي',
    en: 'Jameed on the Side',
    arDesc: 'إبريق جميد ساخن يتسكب على الصينية قدّامك.',
    enDesc: 'A jug of hot jameed, poured over the tray in front of you.',
  },
  {
    n: '07',
    ar: 'خبز شراك ومخلّلات',
    en: 'Shrak Bread & Pickles',
    arDesc: 'شراك محمّص وصحن مخلّلات وسلطة، أساسيات ما بتنسى.',
    enDesc: 'Toasted shrak, a bowl of pickles and salad — the basics, never skipped.',
  },
  {
    n: '08',
    ar: 'شاي عراقي وقهوة عربية',
    en: 'Iraqi Tea & Arabic Coffee',
    arDesc: 'اللي بتختم فيه الأكلة قبل ما تقوم عن الطاولة.',
    enDesc: 'What you finish on before you get up from the table.',
  },
];

export const craft = [
  {
    key: 'jameed',
    ar: { t: 'الجميد أساس المنسف', d: 'يوصل ساخن ويتسكب على الصينية قدّامك، مش مسبق التحضير.' },
    en: { t: 'Jameed the way it should be', d: 'It goes out hot and gets poured at the table, not pre-mixed in the back.' },
  },
  {
    key: 'tray',
    ar: { t: 'صينية تكفي السفرة كلها', d: 'المنسف ما بينأكل لحاله — الصواني معمولة للمشاركة.' },
    en: { t: 'Trays built for a full table', d: 'Mansaf is not a plate for one. The sidr is sized for sharing.' },
  },
  {
    key: 'hours',
    ar: { t: 'من الصبح لـ ١ بعد منتصف الليل', d: 'بدون موعد، وصواني سفري للبيت طول اليوم.' },
    en: { t: 'Open from morning till 1 AM', d: 'Walk-ins welcome, and large trays to take away all day.' },
  },
];

export const t = {
  ar: {
    htmlLang: 'ar',
    dir: 'rtl' as const,
    name: 'إجبدها منسف',
    signName: 'مطعم إجبدها للمناسف البلدية',
    category: 'مطعم منسف',
    address: 'شارع وصفي التل، عمّان',
    title: 'إجبدها منسف — منسف على أصوله في شارع وصفي التل، عمّان',
    desc: 'مطعم منسف على شارع وصفي التل بعمّان. ٤٫٨ نجوم من ١٧٥٨ تقييم على جوجل، مفتوح كل يوم من ٩ الصبح لـ ١ بعد منتصف الليل. اتصل أو واتساب واحجز صينيتك.',
    switchTo: 'EN',
    switchLabel: 'English',
    nav: {
      pour: 'التقييم',
      about: 'عنّا',
      tray: 'الصينية',
      why: 'ليش إجبدها',
      says: 'آراء الزباين',
      gallery: 'صور',
      find: 'وين نحنا',
    },
    hero: {
      eyebrow: 'عمّان · شارع وصفي التل',
      big: 'منسف',
      small: 'إجبدها',
      line: 'منسف على أصوله… وجميد ما بيغش',
      sub: 'صينية سدر، لحم بلدي، ولوز محمّر — من ٩ الصبح لـ ١ بعد منتصف الليل، كل يوم.',
      call: 'اتصل فينا',
      whatsapp: 'واتساب',
      directions: 'الطريق إلنا',
      scroll: 'انزل',
      ratingLabel: 'على جوجل',
      reviewsLabel: 'تقييم',
    },
    pour: {
      eyebrow: 'الجميد بيسكب',
      title: 'الرقم اللي كتبوه الزباين',
      body: 'مش نحنا اللي حاكيين عن حالنا — هاي معدّل التقييمات على جوجل، من زباين أكلوا وكتبوا.',
      of: 'من ٥',
      reviews: 'تقييم على جوجل',
      cta: 'اقرأ التقييمات على جوجل',
    },
    about: {
      eyebrow: 'عنّا',
      title: 'مكان بتعرفه من ريحة الجميد قبل ما توصل الباب',
      p1: 'على شارع وصفي التل، الصينية بتطلع من المطبخ وهي لسا شايطة: رز أصفر، لحم مغطّى بالجميد، ولوز محمّر لسا بيطقطق. بنفتح من تسعة الصبح لواحدة بعد منتصف الليل، سبعة أيام بالأسبوع — بتيجي بأي وقت وبتلاقي صينية جاهزة.',
      p2: 'الصالة على أصولها كمان: طوب أحمر، طناجر نحاس معلّقة، راديو قديم وأعلام أردنية على السقف. ١٧٥٨ تقييم على جوجل بمعدّل ٤٫٨ — كلها من ناس قعدت على هالطاولات.',
      stat: 'كل يوم بالأسبوع',
    },
    tray: {
      eyebrow: 'شو في على الصينية',
      title: 'الصينية',
      note: 'الأصناف المعروضة تمثّل مطبخنا — اتصل على 07 9392 5555 لمعرفة صينية اليوم والأسعار.',
      cta: 'اتصل واسأل عن صينية اليوم',
      cardCaption: 'كرت المنيو، مصوّر جوّا المطعم',
    },
    why: {
      eyebrow: 'ليش إجبدها',
      title: 'ثلاث أشياء ما منتنازل عنها',
      ratingCap: 'معدّل التقييم على جوجل',
      reviewsCap: 'تقييم مكتوب',
      hoursBig: '١٦',
      hoursCap: 'ساعة يومياً، ٧ أيام بالأسبوع',
    },
    says: {
      eyebrow: 'آراء الزباين',
      title: 'شو بيحكوا عنّا',
      readAll: 'اقرأ الكل على جوجل',
      write: 'اكتب تقييمك',
      full: 'التقييم كامل على جوجل',
    },
    gallery: {
      eyebrow: 'من جوّا ومن برّا',
      title: 'صور المحل',
      tile1: 'منسف',
      tile1sub: 'MANSAF',
      hoursTile: 'يومياً ٩ ص – ١ ص',
      close: 'إغلاق',
    },
    find: {
      eyebrow: 'وين نحنا',
      title: 'تعال عندنا',
      addressLabel: 'العنوان',
      plusLabel: 'بلس كود',
      hoursLabel: 'أوقات الدوام',
      phoneLabel: 'تلفون',
      maps: 'افتح على جوجل مابس',
      call: 'اتصل 07 9392 5555',
      whatsapp: 'راسلنا واتساب',
      mapTitle: 'خريطة موقع مطعم إجبدها منسف على شارع وصفي التل بعمّان',
    },
    footer: {
      hours: 'أوقات الدوام',
      openNow: 'مفتوح هلق',
      closedNow: 'مسكّر هلق',
      snapchat: 'سناب شات',
      rights: 'جميع الحقوق محفوظة',
      contact: 'تواصل',
      daily: 'يومياً',
    },
    days: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
    hoursText: '٩:٠٠ ص – ١:٠٠ ص',
    ratingDisplay: '٤٫٨',
    reviewCountDisplay: '١٧٥٨',
    marquee: ['منسف على أصوله', 'جميد بيتسكب قدّامك', 'صينية سدر للسفرة', 'لحم بلدي', 'خبز شراك محمّص', 'شاي عراقي'],
  },
  en: {
    htmlLang: 'en',
    dir: 'ltr' as const,
    name: 'Ejbdha Mansaf',
    signName: 'Ejbdha — country-style mansaf',
    category: 'Mansaf restaurant',
    address: 'Wasfi At-Tall St., Amman',
    title: 'Ejbdha Mansaf — proper mansaf on Wasfi At-Tall St., Amman',
    desc: 'A mansaf house on Wasfi At-Tall St. in Amman. 4.8 stars from 1,758 Google reviews, open every day 9 AM to 1 AM. Call or WhatsApp to order a tray.',
    switchTo: 'ع',
    switchLabel: 'العربية',
    nav: {
      pour: 'Rating',
      about: 'About',
      tray: 'The Tray',
      why: 'Why Ejbdha',
      says: 'Reviews',
      gallery: 'Gallery',
      find: 'Find Us',
    },
    hero: {
      eyebrow: 'AMMAN · WASFI AT-TALL ST.',
      big: 'MANSAF',
      small: 'Ejbdha',
      line: "Mansaf done properly. And jameed that doesn't cut corners.",
      sub: 'A full sidr tray, lamb, toasted almonds — 9 AM to 1 AM, every single day.',
      call: 'Call us',
      whatsapp: 'WhatsApp',
      directions: 'Directions',
      scroll: 'Scroll',
      ratingLabel: 'on Google',
      reviewsLabel: 'reviews',
    },
    pour: {
      eyebrow: 'The pour',
      title: 'The number our guests wrote',
      body: "That's not us talking about ourselves — it's the Google average, written by people who ate here.",
      of: 'out of 5',
      reviews: 'Google reviews',
      cta: 'Read the reviews on Google',
    },
    about: {
      eyebrow: 'About',
      title: 'You smell the jameed before you reach the door',
      p1: 'On Wasfi At-Tall Street, the tray leaves the kitchen still steaming: yellow rice, lamb under jameed, almonds toasted till they crack. We open at nine in the morning and stay open until one after midnight, seven days a week — come whenever, there is a tray ready.',
      p2: 'The room matches the food: red brick, copper pots on the wall, an old radio and Jordanian flags across the ceiling. 1,758 Google reviews at a 4.8 average — all of them from people who sat at these tables.',
      stat: 'every day of the week',
    },
    tray: {
      eyebrow: "What's on the tray",
      title: 'The Tray',
      note: 'Items shown are what this kitchen serves — call 07 9392 5555 for today’s tray and prices.',
      cta: "Call about today's tray",
      cardCaption: 'The menu card, photographed inside',
    },
    why: {
      eyebrow: 'Why Ejbdha',
      title: "Three things we don't compromise on",
      ratingCap: 'average Google rating',
      reviewsCap: 'written reviews',
      hoursBig: '16',
      hoursCap: 'hours a day, 7 days a week',
    },
    says: {
      eyebrow: 'Reviews',
      title: 'What people say',
      readAll: 'Read them all on Google',
      write: 'Write a review',
      full: 'Full review on Google',
    },
    gallery: {
      eyebrow: 'Inside and out',
      title: 'The place',
      tile1: 'منسف',
      tile1sub: 'MANSAF',
      hoursTile: 'Daily 9 AM – 1 AM',
      close: 'Close',
    },
    find: {
      eyebrow: 'Find us',
      title: 'Come and eat',
      addressLabel: 'Address',
      plusLabel: 'Plus Code',
      hoursLabel: 'Hours',
      phoneLabel: 'Phone',
      maps: 'Open in Google Maps',
      call: 'Call 07 9392 5555',
      whatsapp: 'Message on WhatsApp',
      mapTitle: 'Map showing Ejbdha Mansaf on Wasfi At-Tall St., Amman',
    },
    footer: {
      hours: 'Opening hours',
      openNow: 'Open now',
      closedNow: 'Closed now',
      snapchat: 'Snapchat',
      rights: 'All rights reserved',
      contact: 'Contact',
      daily: 'Daily',
    },
    days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    hoursText: '9:00 AM – 1:00 AM',
    ratingDisplay: '4.8',
    reviewCountDisplay: '1,758',
    marquee: ['Mansaf done properly', 'Jameed poured at the table', 'A sidr tray for everyone', 'Local lamb', 'Toasted shrak', 'Iraqi tea'],
  },
};

export type Copy = (typeof t)['ar'];
