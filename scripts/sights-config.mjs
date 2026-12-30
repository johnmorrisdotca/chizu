// Which volcanoes, bridges and plate edges are kept: read by wikidata-sights.mjs and build-sights.mjs. The sources and their terms are in NOTICE.md.

/** An item with an article in this many Wikipedias is one many readers may know. */
export const FEWEST_ARTICLES = { volcano: 22, bridge: 30 };

/** A bridge needs fewer when it is one of the longest: its longest span, or all of it, in metres. */
export const LONG_SPAN = 700;
export const LONG_BRIDGE = 10_000;
export const FEWEST_ARTICLES_LONG = 14;

/** Where the first two tiers end, by the number of articles. The third is all the rest. */
export const TIER_ENDS = { volcano: [50, 150], bridge: [40, 90] };

/** Volcanoes Wikidata files only as mountains, islands, calderas or an ice cap. */
export const ALSO = {
  volcano: [
    "Q43105", // Elbrus
    "Q39651", // Eyjafjallajökull
    "Q82613", // Krakatoa
    "Q131148", // Stromboli
    "Q233836", // Ojos del Salado
    "Q238147", // Pico de Orizaba
    "Q172070", // Mount Kenya
    "Q178124", // Surtsey
    "Q183360", // Lake Toba
    "Q199903", // Lake Taupō
    "Q309098", // Mount Meru
    "Q746787", // Ol Doinyo Lengai
    "Q825347", // Volcán de Colima
    "Q830766", // Bezymianny
    "Q557077", // Whakaari / White Island
    "Q1192560", // Mount Tarawera
    "Q1198576", // Aira Caldera
    "Q2071883", // Santorini
    "Q2205302", // Anak Krakatoa
  ],
  bridge: [],
};

/** Islands, hills and sea floor that are volcanic but are not what a reader means by a volcano; and, of the bridges, roads and aqueducts that are not one bridge. By English label. */
export const LEFT_OUT = {
  volcano: [
    "Ball's Pyramid",
    "Inaccessible Island",
    "Île Amsterdam",
    "Île Saint-Paul",
    "Hanish Islands",
    "Tamu Massif",
    "Říp Mountain",
    "Kaiserstuhl",
    "Vogelsberg",
    "Floreana Island",
    "Santiago Island",
    "Pinta Island",
    "Socorro Island",
    "Española Island",
    "Marchena Island",
    "Rábida Island",
    "Pinzón Island",
    "Mehetia",
    "Antsiferov Island",
    "Central Island",
    "Zuqar Island",
    "Ofu-Olosega",
    "Cantal mountains",
    "Porak",
    "Uzon",
    "Nevado Mismi",
    "Tronador",
    "Cordón del Azufre",
    "Sierra Nevada de Lagunas Bravas",
    "Atlasov Island",
    "Mount Popomanaseu",
    "Drachenfels",
  ],
  bridge: ["Burapha Withi Expressway", "6th October Bridge", "Aqueduct of Segovia", "Gamla bron"],
};

/** Names to use in place of Wikidata's labels, or where it has no Japanese one. By English label: English, then Japanese; null keeps the label. */
export const NAMES = {
  "Yellowstone volcano": ["Yellowstone Caldera", null],
  "Mountain Slamet": ["Mount Slamet", null],
  "Mountain Merbabu": ["Mount Merbabu", null],
  "Lawu Mountain": ["Mount Lawu", null],
  "Kentur Lokon": ["Mount Lokon", null],
  "Gunung Soputanpatepangan": ["Soputan", null],
  "Gunung Galunggung": ["Mount Galunggung", null],
  "Gunung Raung": ["Mount Raung", null],
  "Keli Mutubuurai": ["Kelimutu", null],
  "Guallatiri, Chile": ["Guallatiri", null],
  "Cofre de Peru en tanga": ["Cofre de Perote", null],
  Malinche: ["La Malinche", "マリンチェ山"],
  "El Altar volcano": ["El Altar", null],
  "Antisana volcano": ["Antisana", null],
  "Corazón volcano": ["Corazón", "コラソン山"],
  "Pichincha Volcano": ["Pichincha", "ピチンチャ山"],
  "Corcovado Volcano": ["Corcovado", "コルコバド山"],
  "Santorini caldera": ["Santorini", "サントリーニ島"],
  "Anak Krakatau Island": ["Anak Krakatau", null],
  Illinizas: [null, "イリニサ山"],
  Soufrière: ["La Grande Soufrière", null],
  Broutona: [null, "ブロトナ島"],
  Tipas: [null, "ティパス山"],
  Acotango: [null, "アコタンゴ山"],
  Reventador: [null, "レベンタドール山"],
  "Tata Sabaya": [null, "タタ・サバヤ山"],
  "Volcán Azufral": [null, "アスフラル山"],
  Aracar: [null, "アラカル山"],
  Irruputuncu: [null, "イルプトゥンク山"],
  "Falso Azufre": [null, "ファルソ・アスフレ山"],
  "Cerro Azul": [null, "アスル山"],
  "Cerro El Muerto": [null, "エル・ムエルト山"],
  Antuco: [null, "アントゥコ山"],
  Kolumbo: [null, "コロンボ海底火山"],
  Michinmahuida: [null, "ミチンマウイダ山"],
  "Cerro Escorial": [null, "エスコリアル山"],
  Cabaray: [null, "カバライ山"],
  "pont Saint-Bénézet": ["Pont Saint-Bénézet", null],
  "pont de l'Alma": ["Pont de l'Alma", null],
  "Rio-Antirrio bridge": ["Rio–Antirrio Bridge", null],
  "Danube Bridge": ["Giurgiu–Ruse Friendship Bridge", "ジュルジュ・ルセ友好橋"],
  "Tacoma Narrows Bridge (2007)": ["Tacoma Narrows Bridge", null],
  "Bridge of the Slovak National Uprising": [null, "スロバキア国民蜂起橋"],
  "Duge Bridge": [null, "北盤江大橋"],
  "Third Mainland Bridge": [null, "サード・メインランド橋"],
  "Sarychev Peak": [null, "サリチェフ山"],
  Ebeko: [null, "エベコ山"],
  "Mount Karthala": [null, "カルタラ山"],
  "Mount Shishaldin": [null, "シシャルディン山"],
  "Puy de Sancy": [null, "ピュイ・ド・サンシー"],
  "La Garita Caldera": [null, "ラ・ガリータ・カルデラ"],
  "Liberty Bridge": [null, "自由橋"],
  "The Iron Bridge": [null, "アイアンブリッジ"],
  "Hardanger Bridge": [null, "ハルダンゲル橋"],
  "Pontcysyllte Aqueduct": [null, "ポントカサステ水路橋"],
  "Mount Kazbek": [null, "カズベク山"],
  "Mount Hasan": [null, "ハサン山"],
  Iztaccihuatl: [null, "イスタシワトル山"],
  Lascar: [null, "ラスカル山"],
  Eldgjá: [null, "エルトギャウ"],
  "Nevado del Ruiz": [null, "ネバド・デル・ルイス火山"],
  "Piton de la Fournaise": [null, "ピトン・ド・ラ・フルネーズ"],
  "Soufrière Hills": [null, "スフリエール・ヒルズ"],
  "Hunga Tonga–Hunga Haʻapai": [null, "フンガ・トンガ＝フンガ・ハアパイ"],
  "Arjuno-Welirang": [null, "アルジュノ・ウェリラン山"],
  "Volcán Cerro Negro": [null, "セロ・ネグロ山"],
  Ichinsky: [null, "イチンスキー山"],
  "Kama‘ehuakanaloa Seamount": [null, "ロイヒ海底火山"],
  "Sydney Harbour Bridge": [null, "シドニー・ハーバーブリッジ"],
  "Bosphorus Bridge": [null, "第1ボスポラス橋"],
  "Höga Kusten Bridge": [null, "ヘーガクステン橋"],
  "Jiangyin Yangtze River Bridge": [null, "江陰長江大橋"],
  "First Thai–Lao Friendship Bridge": [null, "第1タイ＝ラオス友好橋"],
  "Penang Bridge": [null, "ペナン大橋"],
  "Westminster Bridge": [null, "ウェストミンスター橋"],
  "Vauxhall Bridge": [null, "ヴォクスホール橋"],
  "1915 Çanakkale Bridge": [null, "チャナッカレ1915橋"],
  "Danyang–Kunshan Grand Bridge": [null, "丹陽・昆山特大橋"],
};

/** The country of a place Natural Earth's shapes put in the wrong one, or that states disagree about (""). */
export const COUNTRIES = { "Mount Kazbek": "GE", "Crimean Bridge": "" };

/** Points put right: Wikidata has this one north of the equator. */
export const POINTS = { "Lawu Mountain": "Point(111.1944 -7.6272)" };

/** Figures put right, in metres (null leaves one out): Wikidata has the approaches' total, a side span or nothing. */
export const FIGURES = {
  "King Fahd Causeway": { span: null },
  "Albert Bridge": { span: null },
  "Great Belt Fixed Link": { span: 1624 },
  "Forth Bridge": { span: 521 },
  "Runyang Yangtze River Bridge": { span: 1490 },
};

/** The plate edges: Peter Bird's PB2002 as Hugo Ahlenius of Nordpil made it GeoJSON (ODC-By 1.0), at one commit, held to its hash. */
export const PLATES = {
  repository: "https://github.com/fraxen/tectonicplates",
  commit: "339b0c56563c118307b1f4542703047f5f698fae",
  file: "PB2002_boundaries.json",
  sha256: "42b3e0876a7e40f133e958ba7ab85f8851b5c693a046fbc3b138e7751863d92a",
  retrieved: "2026-12-30",
};

/** PB2002's 52 plates, by its two-letter codes, with the names in use for them. */
export const PLATE_NAMES = {
  AF: ["African Plate", "アフリカプレート"],
  AM: ["Amur Plate", "アムールプレート"],
  AN: ["Antarctic Plate", "南極プレート"],
  AP: ["Altiplano Plate", "アルティプラーノプレート"],
  AR: ["Arabian Plate", "アラビアプレート"],
  AS: ["Aegean Sea Plate", "エーゲ海プレート"],
  AT: ["Anatolian Plate", "アナトリアプレート"],
  AU: ["Australian Plate", "オーストラリアプレート"],
  BH: ["Birds Head Plate", "バーズヘッドプレート"],
  BR: ["Balmoral Reef Plate", "バルモラル暗礁プレート"],
  BS: ["Banda Sea Plate", "バンダ海プレート"],
  BU: ["Burma Plate", "ビルマプレート"],
  CA: ["Caribbean Plate", "カリブプレート"],
  CL: ["Caroline Plate", "カロリンプレート"],
  CO: ["Cocos Plate", "ココスプレート"],
  CR: ["Conway Reef Plate", "コンウェイ暗礁プレート"],
  EA: ["Easter Plate", "イースタープレート"],
  EU: ["Eurasian Plate", "ユーラシアプレート"],
  FT: ["Futuna Plate", "フツナプレート"],
  GP: ["Galapagos Plate", "ガラパゴスプレート"],
  IN: ["Indian Plate", "インドプレート"],
  JF: ["Juan de Fuca Plate", "ファン・デ・フカプレート"],
  JZ: ["Juan Fernandez Plate", "ファン・フェルナンデスプレート"],
  KE: ["Kermadec Plate", "ケルマデックプレート"],
  MA: ["Mariana Plate", "マリアナプレート"],
  MN: ["Manus Plate", "マヌスプレート"],
  MO: ["Maoke Plate", "マオケプレート"],
  MS: ["Molucca Sea Plate", "モルッカ海プレート"],
  NA: ["North American Plate", "北アメリカプレート"],
  NB: ["North Bismarck Plate", "北ビスマルクプレート"],
  ND: ["North Andes Plate", "北アンデスプレート"],
  NH: ["New Hebrides Plate", "ニューヘブリデスプレート"],
  NI: ["Niuafo'ou Plate", "ニウアフォオウプレート"],
  NZ: ["Nazca Plate", "ナスカプレート"],
  OK: ["Okhotsk Plate", "オホーツクプレート"],
  ON: ["Okinawa Plate", "沖縄プレート"],
  PA: ["Pacific Plate", "太平洋プレート"],
  PM: ["Panama Plate", "パナマプレート"],
  PS: ["Philippine Sea Plate", "フィリピン海プレート"],
  RI: ["Rivera Plate", "リベラプレート"],
  SA: ["South American Plate", "南アメリカプレート"],
  SB: ["South Bismarck Plate", "南ビスマルクプレート"],
  SC: ["Scotia Plate", "スコシアプレート"],
  SL: ["Shetland Plate", "シェトランドプレート"],
  SO: ["Somali Plate", "ソマリアプレート"],
  SS: ["Solomon Sea Plate", "ソロモン海プレート"],
  SU: ["Sunda Plate", "スンダプレート"],
  SW: ["Sandwich Plate", "サンドウィッチプレート"],
  TI: ["Timor Plate", "ティモールプレート"],
  TO: ["Tonga Plate", "トンガプレート"],
  WL: ["Woodlark Plate", "ウッドラークプレート"],
  YA: ["Yangtze Plate", "揚子江プレート"],
};
