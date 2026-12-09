import type { Locale } from '../i18n/config';
import data from './nearby-visit.json';

const kinds = {
  castle: ['城郭', '城郭', 'Castle'],
  garden: ['史跡庭園', '歷史庭園', 'Historic garden'],
  museum: ['博物館・美術館', '博物館或美術館', 'Museum'],
  bath: ['共同浴場', '公共浴場', 'Public bathhouse'],
  park: ['公園', '公園', 'Public park'],
  clock: ['からくり時計', '機關鐘', 'Mechanical clock'],
  ferry: ['市営渡船', '市營渡船', 'Municipal ferry'],
  roadside: ['道の駅', '道路休息站', 'Roadside station'],
  heritage: ['史跡・歴史建築', '史蹟與歷史建築', 'Historic site'],
  learning: ['環境学習施設', '環境教育設施', 'Environmental learning centre'],
  memorial: ['墓地・追悼の場', '墓地與紀念場所', 'Cemetery and memorial'],
  shore: ['海岸から眺める島', '岸上觀賞的海島', 'Island viewed from shore'],
  villa: ['歴史的洋館', '歷史西式宅邸', 'Historic villa'],
  shrine: ['神社', '神社', 'Shinto shrine'],
  island: ['島・公園', '島嶼公園', 'Island park'],
  temple: ['四国遍路の寺院', '四國遍路寺院', 'Shikoku pilgrimage temple']
};

const stays = {
  center: [
    '大街道周辺を拠点にすると、城下の見学と市内電車での移動を組み合わせやすくなります。',
    '住在大街道一帶，方便步行遊城下町，也能接上市內電車。',
    'Stay near Okaido for walks around the castle district and quick access to the city tram.'
  ],
  dogo: [
    '道後温泉駅周辺に泊まると、道後の町歩きや入浴を朝夕の散策と組み合わせられます。',
    '住在道後溫泉站附近，可把清晨或傍晚散步與泡湯排在同一天。',
    'Stay near Dogo Onsen Station to combine the area’s walks with an early or evening bath.'
  ],
  rail: [
    '鉄道を使う日はJR松山駅周辺、伊予鉄の郊外電車で回る日は松山市駅周辺を拠点にすると移動を組み立てやすくなります。',
    '搭JR安排行程可住JR松山站附近，當天以伊予鐵郊外電車為主則可住松山市站附近。',
    'Use the area around JR Matsuyama Station for JR trips, or Matsuyama City Station for days planned around the Iyotetsu suburban trains.'
  ],
  south: [
    '松山市駅周辺は市南部へのバスや郊外電車を使う日の拠点になります。朝早く出る場合は前夜に最初の便を見ておきましょう。',
    '住松山市站附近，方便轉搭往城南的巴士或郊外電車。早出門可先查隔天的第一班車。',
    'Base yourself by Matsuyama City Station for buses or suburban trains south of town. Check your first departure the night before an early start.'
  ],
  hojo: [
    'JR松山駅周辺を拠点にすると北条方面へ出やすくなります。早い便を使う日は、駅までの移動と帰りの時刻を合わせて考えましょう。',
    '住JR松山站周邊，搭車往北條較方便。要趕早班時，一併安排到站時間與回程班次。',
    'Stay near JR Matsuyama Station for rail access to Hōjō. When planning an early departure, check the station transfer and last return service together.'
  ]
};

interface VisitText {
  tag: string;
  hours: string;
  price: string;
  arrival: string;
  steps: readonly string[];
  notice: string;
  question: string;
  extendedHours?: string;
}
interface VisitRecord {
  type: keyof typeof kinds;
  base: keyof typeof stays;
  address?: readonly string[];
  phone?: string;
  source: string;
  texts: readonly VisitText[];
}
const records = data as Record<string, VisitRecord>;

export function getNearbyVisit(slug: string, locale: Locale, fallback?: { address: string; phone: string }) {
  const index = locale === 'ja' ? 0 : locale === 'zh-Hant' ? 1 : 2;
  const record = records[slug];
  if (!record) throw new Error(`Missing visitor information for ${slug}`);
  const text = record.texts[index];
  const address = record.address?.[index] ?? fallback?.address;
  const phone = record.phone ?? fallback?.phone;
  if (!text || !address || !phone) throw new Error(`Incomplete ${locale} visitor information for ${slug}`);
  return {
    ...text, slug, address, phone, source: record.source, temple: record.type === 'temple',
    type: kinds[record.type][index], stay: stays[record.base][index]
  };
}

export type NearbyVisit = ReturnType<typeof getNearbyVisit>;
