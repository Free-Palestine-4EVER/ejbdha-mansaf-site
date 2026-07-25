// Single shallow module that owns every relative path back to ./photos/.
// photo-5 is byte-identical to photo-1 and photo-8 to photo-2 (verified by md5),
// so only the canonical file of each pair is imported.
import storefrontNight from '../../photos/photo-1.jpg';
import menuCard from '../../photos/photo-2.jpg';
import trayWithJameed from '../../photos/photo-3.jpg';
import shrakCloseup from '../../photos/photo-4.jpg';
import storefrontNeon from '../../photos/photo-6.jpg';
import mansafPlate from '../../photos/photo-7.jpg';
import interiorHeritage from '../../photos/photo-9.jpg';
import diningRoom from '../../photos/photo-10.jpg';
import trayHero from '../../photos/photo-11.jpg';
import archedFacade from '../../photos/photo-12.jpg';

export {
  storefrontNight,
  menuCard,
  trayWithJameed,
  shrakCloseup,
  storefrontNeon,
  mansafPlate,
  interiorHeritage,
  diningRoom,
  trayHero,
  archedFacade,
};

type Alt = { ar: string; en: string };

export const alt: Record<string, Alt> = {
  storefrontNight: {
    ar: 'واجهة مطعم إجبدها ليلاً، حروف EJBDHA البرتقالية على لوح كريمي وكراسي خشبية على الرصيف',
    en: 'Ejbdha at night — the rust-orange EJBDHA lettering across a cream fascia, bentwood chairs out on the pavement',
  },
  menuCard: {
    ar: 'كرت المنيو المطبوع لمطعم إجبدها للمناسف البلدية على طاولة خشبية',
    en: "Ejbdha's printed menu card resting on a wooden table inside the restaurant",
  },
  trayWithJameed: {
    ar: 'صينية منسف بالرز واللحم واللوز المحمّر، وإبريق زجاجي مليان جميد بجانبها وصحن مخلّلات',
    en: 'A mansaf tray of rice, lamb and toasted almonds beside a glass jug of jameed and a bowl of pickles',
  },
  shrakCloseup: {
    ar: 'خبز شراك محمّص فوق طبقة رز أصفر ولوز محمّر، لقطة قريبة',
    en: 'Close-up of toasted shrak bread laid over yellow rice scattered with browned almonds',
  },
  storefrontNeon: {
    ar: 'واجهة إجبدها الزجاجية ليلاً وإشارة EJBDHA النيون البرتقالية فوقها والمحل مليان زباين',
    en: 'The glass frontage at night under the glowing orange EJBDHA neon sign, the room full of diners',
  },
  mansafPlate: {
    ar: 'صحن منسف فردي: رز أصفر وقطع لحم بالجميد ولوز محمّر وخبز شراك',
    en: 'A single mansaf plate — yellow rice, lamb in jameed, toasted almonds and folded shrak bread',
  },
  interiorHeritage: {
    ar: 'ركن من داخل المطعم: جدار طوب أحمر، طناجر نحاس معلّقة، راديو قديم وتلفون بقرص، وأعلام أردنية على السقف',
    en: 'A corner inside — red brick, hanging copper pots, a vintage radio and rotary phone, Jordanian flags strung overhead',
  },
  diningRoom: {
    ar: 'صالة الأكل نهاراً: طاولات وكراسي خشبية، جدار طوب، وسقف خشبي وشبابيك واسعة على الشارع',
    en: 'The dining room by day — wooden tables and chairs, a brick wall, timber ceiling and wide windows onto the street',
  },
  trayHero: {
    ar: 'صينية منسف كبيرة: قالب رز، قطع لحم مغطّاة بالجميد، لوز محمّر وخبز شراك ملفوف على الطرف',
    en: 'A full sidr tray of mansaf — moulded rice, lamb under jameed, toasted almonds and rolled shrak at the edge',
  },
  archedFacade: {
    ar: 'واجهة المطعم نهاراً بأقواسها السوداء والبرتقالية ولافتة «اجبدها للمناسف البلدية»',
    en: 'The daytime facade — black and orange arches under the Arabic sign reading "Ejbdha, for country-style mansaf"',
  },
};
