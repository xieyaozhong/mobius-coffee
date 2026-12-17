(() => {
  'use strict';

  const KEYS = Object.freeze({
    MENU: 'mobiusCoffeeMenuV3',
    MENU_LEGACY: 'mobiusCoffeeMenuV2',
    RESERVATIONS: 'mobiusCoffeeReservationsV2',
    EVENTS: 'mobiusCoffeeEventsV2',
    SETTINGS: 'mobiusCoffeeSettingsV2',
    INQUIRY: 'mobiusCoffeeInquiryV2'
  });

  const DEFAULT_SETTINGS = Object.freeze({
    storeName: 'Mobius Coffee',
    tagline: '品味就是對生活的認知',
    phone: '0975818368',
    email: 'handsomeboy784@gmail.com',
    address: '台中市北屯區南京東路三段12巷28弄23號',
    openHour: 12,
    closeHour: 20,
    hoursText: '每日 12:00–20:00',
    announcement: '每日 12:00–20:00 營業｜線上預約與「咖啡路人盃」報名開放中',
    instagramUrl: 'https://www.instagram.com/',
    instagramHandle: '@mobius.coffee',
    lineUrl: '',
    googleFormUrl: '',
    googleFormFields: {
      name: '',
      phone: '',
      date: '',
      time: '',
      people: '',
      note: ''
    },
    eventFormUrl: '',
    eventFormFields: {
      eventName: '',
      eventPhone: '',
      eventTitle: ''
    }
  });

  const DEFAULT_MENU = Object.freeze([
    {
      id: 'mobius-latte',
      name: '莫比烏斯拿鐵',
      en: 'Mobius Signature Latte',
      category: 'coffee',
      badge: 'Signature',
      price: 130,
      priceNote: 'NT$ 130',
      description: '自家中深焙雙份濃縮與絲絨鮮奶，帶出烤焦糖、榛果與可可尾韻。',
      notes: ['焦糖', '烤榛果', '絲絨奶泡'],
      image: 'assets/photos/latte-pour.webp',
      featured: true,
      available: true
    },
    {
      id: 'hand-drip',
      name: '單品手沖',
      en: 'Seasonal Pour Over',
      category: 'coffee',
      badge: 'Hand Drip',
      price: 160,
      priceNote: 'NT$ 160 起',
      description: '依每季產區微批次豆單現磨手沖，清澈呈現花果酸質與蜂蜜甜感。',
      notes: ['白花', '柑橘莓果', '蜂蜜'],
      image: 'assets/photos/handdrip.webp',
      featured: true,
      available: true
    },
    {
      id: 'dirty-iced-latte',
      name: '琥珀髒髒冰拿鐵',
      en: 'Amber Dirty Latte',
      category: 'coffee',
      badge: 'Iced',
      price: 145,
      priceNote: 'NT$ 145',
      description: '將溫熱義式濃縮緩緩傾入冰鎮鮮奶，大口品飲冷熱交織的濃醇層次。',
      notes: ['黑糖', '黑巧', '冰鎮鮮奶'],
      image: 'assets/photos/iced-latte.webp',
      featured: false,
      available: true
    },
    {
      id: 'double-espresso',
      name: '經典雙份濃縮',
      en: 'Double Espresso',
      category: 'coffee',
      badge: 'Espresso',
      price: 100,
      priceNote: 'NT$ 100',
      description: '綿密虎斑油脂與飽滿醇厚度，感受 Mobius 配方豆最純粹的靈魂。',
      notes: ['黑可可', '太妃糖', '厚實'],
      image: 'assets/photos/espresso-shot.webp',
      featured: false,
      available: true
    },
    {
      id: 'signature-cold-brew',
      name: '冰萃冷釀黑咖啡',
      en: 'Signature Cold Brew',
      category: 'coffee',
      badge: 'Cold Brew',
      price: 140,
      priceNote: 'NT$ 140',
      description: '18 小時低溫慢萃，酒香果韻與絲滑黑可可收尾，搭手工透亮方冰。',
      notes: ['微醺果香', '黑可可', '18h 慢萃'],
      image: 'assets/photos/cold-brew.webp',
      featured: true,
      available: true
    },
    {
      id: 'sicilian-lemon-coffee',
      name: '西西里炙燒檸檬咖啡',
      en: 'Sicilian Espresso Lemonade',
      category: 'coffee',
      badge: 'Iced',
      price: 155,
      priceNote: 'NT$ 155',
      description: '現榨屏東綠檸檬汁、微糖平衡與雙份濃縮，點綴炙燒焦糖檸檬片。',
      notes: ['屏東綠檸檬', '焦糖炙燒', '清爽酸甜'],
      image: 'assets/photos/sicilian-coffee.webp',
      featured: false,
      available: true
    },
    {
      id: 'velvet-flat-white',
      name: '絲絨小白球（澳白）',
      en: 'Velvet Flat White',
      category: 'coffee',
      badge: 'Hot',
      price: 135,
      priceNote: 'NT$ 135',
      description: '雙份精粹濃縮搭極細緻薄微奶泡，保留更濃郁的堅果可可咖啡體。',
      notes: ['精粹濃縮', '極細奶泡', '烤堅果'],
      image: 'assets/photos/flat-white.webp',
      featured: false,
      available: true
    },
    {
      id: 'classic-americano',
      name: '經典美式黑咖啡',
      en: 'House Americano',
      category: 'coffee',
      badge: 'Classic',
      price: 110,
      priceNote: 'NT$ 110',
      description: '以雙份自家中深焙濃縮調和潔淨熱水或冰塊，順口明亮、帶著黑糖與烤堅果餘韻。',
      notes: ['黑糖甜感', '烤堅果', '乾淨順口'],
      image: 'assets/photos/brand-mug.webp',
      featured: false,
      available: true
    },
    {
      id: 'uji-matcha-latte',
      name: '宇治小山園抹茶拿鐵',
      en: 'Uji Matcha Latte',
      category: 'noncoffee',
      badge: 'Matcha',
      price: 160,
      priceNote: 'NT$ 160',
      description: '現刷京都宇治手摘抹茶，翠綠茶韻與鮮奶呈現優雅分層，回甘不澀。',
      notes: ['京都宇治', '現刷茶筅', '清雅回甘'],
      image: 'assets/photos/matcha-latte.webp',
      featured: true,
      available: true
    },
    {
      id: 'kyoto-hojicha-latte',
      name: '京都深焙焙茶鮮奶',
      en: 'Kyoto Hojicha Latte',
      category: 'noncoffee',
      badge: 'Tea Latte',
      price: 145,
      priceNote: 'NT$ 145',
      description: '炭焙莖茶獨有的溫潤焦糖堅果香，低咖啡因、午後與傍晚都安心。',
      notes: ['炭焙茶香', '焦糖堅果', '低咖啡因'],
      image: 'assets/photos/hojicha-latte.webp',
      featured: false,
      available: true
    },
    {
      id: 'osmanthus-oolong-fizz',
      name: '桂花烏龍氣泡冷泡',
      en: 'Osmanthus Oolong Fizz',
      category: 'noncoffee',
      badge: 'Sparkling',
      price: 135,
      priceNote: 'NT$ 135',
      description: '台灣高山金萱烏龍低溫冷泡，融合金黃桂花釀與細緻氣泡，清雅順口。',
      notes: ['高山烏龍', '桂花釀', '微氣泡'],
      image: 'assets/photos/osmanthus-oolong.webp',
      featured: false,
      available: true
    },
    {
      id: 'valrhona-dark-cocoa',
      name: '70% 法芙娜可可歐蕾',
      en: 'Valrhona Dark Cocoa',
      category: 'noncoffee',
      badge: 'Cocoa',
      price: 145,
      priceNote: 'NT$ 145',
      description: '莊園苦甜黑巧融於熱鮮奶，鋪上細緻可可碎，濃醇不膩口的大人系風味。',
      notes: ['70% 黑巧', '法芙娜', '濃醇微苦'],
      image: 'assets/photos/dark-cocoa.webp',
      featured: false,
      available: true
    },
    {
      id: 'brown-sugar-pudding',
      name: '黑糖焦糖布丁',
      en: 'Brown Sugar Custard Pudding',
      category: 'dessert',
      badge: 'Dessert',
      price: 90,
      priceNote: 'NT$ 90',
      description: '每日低溫慢烤，綿密濃厚蛋香搭配手熬微苦大人系焦糖醬。',
      notes: ['微苦焦糖', '濃厚蛋香', '滑順'],
      image: 'assets/photos/pudding.webp',
      featured: true,
      available: true
    },
    {
      id: 'classic-tiramisu',
      name: '濃縮酒香提拉米蘇',
      en: 'Espresso Tiramisu',
      category: 'dessert',
      badge: 'Dessert',
      price: 140,
      priceNote: 'NT$ 140',
      description: '浸潤現萃義式濃縮的手指餅乾，層疊馬斯卡彭慕斯與法芙娜可可粉。',
      notes: ['馬斯卡彭', '咖啡酒香', '微苦可可'],
      image: 'assets/photos/tiramisu.webp',
      featured: false,
      available: true
    },
    {
      id: 'butter-croissant',
      name: '法式發酵奶油可頌',
      en: 'French Butter Croissant',
      category: 'dessert',
      badge: 'Bakery',
      price: 85,
      priceNote: 'NT$ 85',
      description: '現烤酥脆蜂巢千層，濃郁奶油香氣是午後拿鐵的最佳拍檔。',
      notes: ['酥脆千層', '奶油香', '現烤溫熱'],
      image: 'assets/photos/croissant-latte.webp',
      featured: false,
      available: true
    },
    {
      id: 'rosemary-espresso-tonic',
      name: '迷迭香濃縮特調',
      en: 'Rosemary Espresso Fizz',
      category: 'special',
      badge: 'Seasonal',
      price: 165,
      priceNote: 'NT$ 165',
      description: '炙燒迷迭香草本氣息結合微氣泡通寧與果香濃縮，俐落清爽。',
      notes: ['迷迭香', '柑橘皮', '綿密氣泡'],
      image: 'assets/photos/espresso-tonic.webp',
      featured: false,
      available: true
    },
    {
      id: 'passerby-cup-set',
      name: '咖啡路人盃套餐',
      en: 'Passerby Cup Tasting Set',
      category: 'special',
      badge: 'Limited',
      price: 250,
      priceNote: 'NT$ 250',
      description: '雙款單品黑咖啡試飲組，含「咖啡路人盃」活動入場與評分卡乙份。',
      notes: ['雙款試飲', '活動入場', '限量'],
      image: 'assets/photos/beans-scoop.webp',
      featured: true,
      available: true
    },
    {
      id: 'bean-ethiopia-washed',
      name: '衣索比亞 耶加雪菲 果丁丁',
      en: 'Ethiopia Yirgacheffe Worka',
      category: 'beans',
      badge: '淺焙・水洗',
      origin: '衣索比亞',
      process: '水洗',
      roast: '淺焙',
      roastLevel: 1,
      weight: '227g（半磅）',
      price: 480,
      priceNote: 'NT$ 480',
      description: '綻放清雅茉莉花與佛手柑香氣，入口明亮如檸檬紅茶，尾韻轉為白桃甜感。',
      notes: ['茉莉花', '白桃', '佛手柑'],
      image: 'assets/photos/bean-ethiopia-washed.webp',
      featured: true,
      available: true
    },
    {
      id: 'bean-panama-geisha',
      name: '巴拿馬 波奎特 藝伎',
      en: 'Panama Boquete Geisha',
      category: 'beans',
      badge: '淺焙・蜜處理',
      origin: '巴拿馬',
      process: '蜜處理',
      roast: '淺焙',
      roastLevel: 1,
      weight: '115g（四分之一磅）',
      price: 780,
      priceNote: 'NT$ 780',
      description: '高海拔微批次藝伎，細緻橙花與水蜜桃果香交織，如高山烏龍般綿長甘甜。',
      notes: ['橙花', '水蜜桃', '烏龍茶韻'],
      image: 'assets/photos/bean-panama-geisha.webp',
      featured: true,
      available: true
    },
    {
      id: 'bean-kenya-aa',
      name: '肯亞 涅里 AA TOP',
      en: 'Kenya Nyeri AA TOP',
      category: 'beans',
      badge: '淺中焙・水洗',
      origin: '肯亞',
      process: '肯亞式水洗',
      roast: '淺中焙',
      roastLevel: 2,
      weight: '227g（半磅）',
      price: 520,
      priceNote: 'NT$ 520',
      description: '飽滿多汁的黑醋栗與蔓越莓果酸，伴隨紅葡萄柚與蔗糖般的扎實甜度。',
      notes: ['黑醋栗', '蔓越莓', '紅葡萄柚'],
      image: 'assets/photos/bean-kenya-aa.webp',
      featured: false,
      available: true
    },
    {
      id: 'bean-ethiopia-natural',
      name: '衣索比亞 西達摩 桃可可',
      en: 'Ethiopia Sidama Natural',
      category: 'beans',
      badge: '淺中焙・厭氧日曬',
      origin: '衣索比亞',
      process: '厭氧日曬',
      roast: '淺中焙',
      roastLevel: 2,
      weight: '227g（半磅）',
      price: 540,
      priceNote: 'NT$ 540',
      description: '奔放濃郁的熟草莓、藍莓果醬與水蜜桃軟糖香氣，收尾帶有滑順可可脂甜感。',
      notes: ['熟草莓', '藍莓果醬', '蜜桃'],
      image: 'assets/photos/bean-ethiopia-natural.webp',
      featured: false,
      available: true
    },
    {
      id: 'bean-guatemala',
      name: '瓜地馬拉 薇薇特南果',
      en: 'Guatemala Huehuetenango',
      category: 'beans',
      badge: '中焙・水洗',
      origin: '瓜地馬拉',
      process: '水洗',
      roast: '中焙',
      roastLevel: 3,
      weight: '227g（半磅）',
      price: 450,
      priceNote: 'NT$ 450',
      description: '圓潤討喜的焦糖蘋果與烤杏仁香氣，融入牛奶巧克力般柔滑甜感，耐喝百搭。',
      notes: ['焦糖蘋果', '烤杏仁', '牛奶巧克'],
      image: 'assets/photos/bean-guatemala.webp',
      featured: false,
      available: true
    },
    {
      id: 'house-blend-beans',
      name: '自家烘焙配方豆（半磅）',
      en: 'House Blend 227g',
      category: 'beans',
      badge: '中深焙・配方',
      origin: '衣索比亞 × 哥倫比亞',
      process: '綜合配方',
      roast: '中深焙',
      roastLevel: 4,
      weight: '227g（半磅）',
      price: 420,
      priceNote: 'NT$ 420',
      description: '中深焙平衡調性，義式與手沖皆宜，在家也能重現店內溫暖黑巧堅果香氣。',
      notes: ['黑巧堅果', '焦糖甜感', '義式手沖'],
      image: 'assets/photos/bean-bag.webp',
      featured: false,
      available: true
    },
    {
      id: 'bean-mandheling',
      name: '蘇門答臘 黃金曼特寧',
      en: 'Sumatra Golden Mandheling',
      category: 'beans',
      badge: '深焙・濕刨法',
      origin: '印尼 蘇門答臘',
      process: '三次手選濕刨',
      roast: '深焙',
      roastLevel: 5,
      weight: '227g（半磅）',
      price: 460,
      priceNote: 'NT$ 460',
      description: '厚實奶油般醇度，展現 80% 黑巧克力、杉木香料與焦糖甘草的沉穩餘韻。',
      notes: ['80% 黑巧', '杉木香料', '厚實回甘'],
      image: 'assets/photos/bean-mandheling.webp',
      featured: false,
      available: true
    }
  ]);

  const GALLERY_ITEMS = Object.freeze([
    { src: 'assets/photos/latte-pour.webp', title: '莫比烏斯拿鐵拉花', category: 'Latte Art', caption: '絲絨奶泡與中深焙濃縮的日常平衡。', span: 'tall' },
    { src: 'assets/photos/storefront.webp', title: '北屯街角門面', category: 'Space', caption: '霧黑立面與溫潤木門，藏身南京東路三段靜謐巷弄。', span: 'wide' },
    { src: 'assets/photos/handdrip.webp', title: 'V60 單品手沖', category: 'Pour Over', caption: '穩定細水流喚醒每支微批次生豆的產區花果香。' },
    { src: 'assets/photos/tiramisu.webp', title: '提拉米蘇與冰美式', category: 'Pairing', caption: '午後最剛好的微苦與綿密。' },
    { src: 'assets/photos/interior.webp', title: '暖光窗邊座位', category: 'Space', caption: '留給閱讀、對話與放空的慢節奏角落。' },
    { src: 'assets/photos/espresso-shot.webp', title: '雙份濃縮萃取', category: 'Espresso', caption: '精準粉水比與壓力，凝練出琥珀色油脂。' },
    { src: 'assets/photos/beans-scoop.webp', title: '每日新鮮選豆', category: 'Roastery', caption: '手工挑除瑕疵豆，守住每一杯的乾淨度。' },
    { src: 'assets/photos/iced-latte.webp', title: '琥珀髒髒冰拿鐵', category: 'Iced Coffee', caption: '濃縮下沉的漸層瞬間，濃醇不膩口。' },
    { src: 'assets/photos/espresso-tonic.webp', title: '迷迭香濃縮特調', category: 'Signature', caption: '高腳杯盛裝的草本清爽系黑咖啡。' },
    { src: 'assets/photos/croissant-latte.webp', title: '可頌與晨間拿鐵', category: 'Bakery', caption: '剛出爐的酥脆千層與溫熱霧黑陶杯。' },
    { src: 'assets/photos/brand-mug.webp', title: 'Mobius 霧黑馬克杯', category: 'Object', caption: '陽光灑落木桌，陪伴緩慢流動的午後。' },
    { src: 'assets/photos/bean-bag.webp', title: 'House Blend 配方豆', category: 'Roastery', caption: '把屬於 Mobius Coffee 的香氣帶回日常餐桌。' }
  ]);

  const PHOTO_OPTIONS = Object.freeze([
    { value: 'assets/photos/latte-pour.webp', label: '拿鐵拉花', group: '咖啡飲品' },
    { value: 'assets/photos/handdrip.webp', label: '單品手沖', group: '咖啡飲品' },
    { value: 'assets/photos/iced-latte.webp', label: '琥珀髒髒冰拿鐵', group: '咖啡飲品' },
    { value: 'assets/photos/espresso-shot.webp', label: '雙份濃縮', group: '咖啡飲品' },
    { value: 'assets/photos/cold-brew.webp', label: '冰萃冷釀黑咖啡', group: '咖啡飲品' },
    { value: 'assets/photos/sicilian-coffee.webp', label: '西西里炙燒檸檬咖啡', group: '咖啡飲品' },
    { value: 'assets/photos/flat-white.webp', label: '絲絨小白球（澳白）', group: '咖啡飲品' },
    { value: 'assets/photos/brand-mug.webp', label: '經典美式（霧黑馬克杯）', group: '咖啡飲品' },
    { value: 'assets/photos/espresso-tonic.webp', label: '迷迭香濃縮特調', group: '咖啡飲品' },
    { value: 'assets/photos/matcha-latte.webp', label: '宇治小山園抹茶拿鐵', group: '茶飲／非咖啡' },
    { value: 'assets/photos/hojicha-latte.webp', label: '京都深焙焙茶鮮奶', group: '茶飲／非咖啡' },
    { value: 'assets/photos/osmanthus-oolong.webp', label: '桂花烏龍氣泡冷泡', group: '茶飲／非咖啡' },
    { value: 'assets/photos/dark-cocoa.webp', label: '70% 法芙娜可可歐蕾', group: '茶飲／非咖啡' },
    { value: 'assets/photos/bean-ethiopia-washed.webp', label: '衣索比亞 耶加雪菲（淺焙）', group: '自家焙豆' },
    { value: 'assets/photos/bean-panama-geisha.webp', label: '巴拿馬 波奎特藝伎（淺焙）', group: '自家焙豆' },
    { value: 'assets/photos/bean-kenya-aa.webp', label: '肯亞 涅里 AA（淺中焙）', group: '自家焙豆' },
    { value: 'assets/photos/bean-ethiopia-natural.webp', label: '衣索比亞 桃可可（淺中焙）', group: '自家焙豆' },
    { value: 'assets/photos/bean-guatemala.webp', label: '瓜地馬拉 薇薇特南果（中焙）', group: '自家焙豆' },
    { value: 'assets/photos/bean-bag.webp', label: '自家烘焙配方豆（中深焙）', group: '自家焙豆' },
    { value: 'assets/photos/bean-mandheling.webp', label: '蘇門答臘 黃金曼特寧（深焙）', group: '自家焙豆' },
    { value: 'assets/photos/beans-scoop.webp', label: '新鮮咖啡豆勺', group: '自家焙豆' },
    { value: 'assets/photos/pudding.webp', label: '黑糖焦糖布丁', group: '甜點／其他' },
    { value: 'assets/photos/tiramisu.webp', label: '濃縮酒香提拉米蘇', group: '甜點／其他' },
    { value: 'assets/photos/croissant-latte.webp', label: '法式發酵奶油可頌', group: '甜點／其他' }
  ]);

  const DEFAULT_RESERVATIONS = Object.freeze([]);
  const DEFAULT_EVENTS = Object.freeze([]);

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return clone(fallback);
      return JSON.parse(raw);
    } catch {
      return clone(fallback);
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function getSettings() {
    const saved = readJson(KEYS.SETTINGS, {});
    return {
      ...clone(DEFAULT_SETTINGS),
      ...saved,
      googleFormFields: { ...DEFAULT_SETTINGS.googleFormFields, ...(saved.googleFormFields || {}) },
      eventFormFields: { ...DEFAULT_SETTINGS.eventFormFields, ...(saved.eventFormFields || {}) }
    };
  }

  function saveSettings(partial) {
    const next = {
      ...getSettings(),
      ...partial,
      googleFormFields: { ...getSettings().googleFormFields, ...(partial?.googleFormFields || {}) },
      eventFormFields: { ...getSettings().eventFormFields, ...(partial?.eventFormFields || {}) }
    };
    writeJson(KEYS.SETTINGS, next);
    return next;
  }

  function getMenu() {
    const saved = readJson(KEYS.MENU, null);
    if (Array.isArray(saved) && saved.length) return saved;
    const legacy = readJson(KEYS.MENU_LEGACY, null);
    const merged = clone(DEFAULT_MENU);
    if (Array.isArray(legacy) && legacy.length) {
      const legacyById = new Map(legacy.filter(x => x && x.id).map(x => [x.id, x]));
      merged.forEach(item => {
        const prev = legacyById.get(item.id);
        if (prev && prev.available === false) item.available = false;
      });
      const defaultIds = new Set(merged.map(x => x.id));
      legacy.forEach(item => {
        if (item && item.id && !defaultIds.has(item.id) && item.name) {
          merged.push(item);
        }
      });
    }
    writeJson(KEYS.MENU, merged);
    return merged;
  }

  function saveMenu(items) {
    writeJson(KEYS.MENU, Array.isArray(items) ? items : clone(DEFAULT_MENU));
    return getMenu();
  }

  function resetMenu() {
    writeJson(KEYS.MENU, clone(DEFAULT_MENU));
    return getMenu();
  }

  function getReservations() {
    const rows = readJson(KEYS.RESERVATIONS, DEFAULT_RESERVATIONS);
    return Array.isArray(rows) ? rows : [];
  }

  function addReservation(entry) {
    const rows = getReservations();
    const record = {
      id: `RES-${Date.now().toString(36).toUpperCase().slice(-5)}`,
      name: String(entry.name || '').trim(),
      phone: String(entry.phone || '').trim(),
      date: String(entry.date || '').trim(),
      time: String(entry.time || '').trim(),
      people: Math.max(1, Math.min(20, Number(entry.people || 2))),
      note: String(entry.note || '').trim(),
      status: 'pending',
      channel: entry.channel || 'website',
      createdAt: new Date().toISOString()
    };
    rows.unshift(record);
    writeJson(KEYS.RESERVATIONS, rows.slice(0, 300));
    return record;
  }

  function updateReservationStatus(id, status) {
    const rows = getReservations().map(row => row.id === id ? { ...row, status } : row);
    writeJson(KEYS.RESERVATIONS, rows);
    return rows;
  }

  function deleteReservation(id) {
    const rows = getReservations().filter(row => row.id !== id);
    writeJson(KEYS.RESERVATIONS, rows);
    return rows;
  }

  function getEvents() {
    const rows = readJson(KEYS.EVENTS, DEFAULT_EVENTS);
    return Array.isArray(rows) ? rows : [];
  }

  function addEventRegistration(entry) {
    const rows = getEvents();
    const record = {
      id: `EVT-${Date.now().toString(36).toUpperCase().slice(-5)}`,
      eventTitle: String(entry.eventTitle || '咖啡路人盃').trim(),
      name: String(entry.name || '').trim(),
      phone: String(entry.phone || '').trim(),
      note: String(entry.note || '').trim(),
      status: 'confirmed',
      channel: entry.channel || 'website',
      createdAt: new Date().toISOString()
    };
    rows.unshift(record);
    writeJson(KEYS.EVENTS, rows.slice(0, 300));
    return record;
  }

  function updateEventStatus(id, status) {
    const rows = getEvents().map(row => row.id === id ? { ...row, status } : row);
    writeJson(KEYS.EVENTS, rows);
    return rows;
  }

  function deleteEventRegistration(id) {
    const rows = getEvents().filter(row => row.id !== id);
    writeJson(KEYS.EVENTS, rows);
    return rows;
  }

  function getInquiry() {
    const items = readJson(KEYS.INQUIRY, []);
    return Array.isArray(items) ? items : [];
  }

  function saveInquiry(items) {
    const unique = Array.from(new Set((items || []).map(x => String(x || '').trim()).filter(Boolean)));
    writeJson(KEYS.INQUIRY, unique);
    return unique;
  }

  function escapeCsvCell(value) {
    const str = String(value ?? '');
    if (/[",\r\n]/.test(str)) return `"${str.replace(/"/g, '""')}"`;
    return str;
  }

  function downloadCsv(filename, headers, rows) {
    const lines = [
      headers.map(escapeCsvCell).join(','),
      ...rows.map(row => row.map(escapeCsvCell).join(','))
    ];
    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function isOpenNow(settings = getSettings()) {
    try {
      const nowStr = new Date().toLocaleString('en-US', { timeZone: 'Asia/Taipei', hour12: false });
      const timePart = nowStr.split(',')[1]?.trim() || '';
      const [hStr, mStr] = timePart.split(':');
      const hour = Number(hStr);
      const min = Number(mStr);
      if (!Number.isFinite(hour)) return null;
      const minutes = hour * 60 + (Number.isFinite(min) ? min : 0);
      return minutes >= settings.openHour * 60 && minutes < settings.closeHour * 60;
    } catch {
      return null;
    }
  }

  function todayIsoTaipei() {
    try {
      const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Taipei',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      }).formatToParts(new Date());
      const get = type => parts.find(p => p.type === type)?.value || '';
      return `${get('year')}-${get('month')}-${get('day')}`;
    } catch {
      return new Date().toISOString().slice(0, 10);
    }
  }

  function formatDateTime(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return String(iso);
    return d.toLocaleString('zh-TW', {
      timeZone: 'Asia/Taipei',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function isGoogleFormConfigured(settings = getSettings()) {
    const url = String(settings.googleFormUrl || '').trim();
    return /^https:\/\/docs\.google\.com\/forms\/d\/e\/.+\/formResponse/.test(url) && !url.includes('你的Google表單ID');
  }

  function isEventFormConfigured(settings = getSettings()) {
    const url = String(settings.eventFormUrl || '').trim();
    return /^https:\/\/docs\.google\.com\/forms\/d\/e\/.+\/formResponse/.test(url) && !url.includes('你的Google表單ID');
  }

  function buildLineShareUrl(message, settings = getSettings()) {
    const custom = String(settings.lineUrl || '').trim();
    if (custom && /^https?:\/\//i.test(custom)) {
      return custom;
    }
    return `https://line.me/R/share?text=${encodeURIComponent(message)}`;
  }

  window.MOBIUS_STORE = {
    KEYS,
    DEFAULT_SETTINGS,
    DEFAULT_MENU,
    PHOTO_OPTIONS,
    GALLERY_ITEMS,
    getSettings,
    saveSettings,
    getMenu,
    saveMenu,
    resetMenu,
    getReservations,
    addReservation,
    updateReservationStatus,
    deleteReservation,
    getEvents,
    addEventRegistration,
    updateEventStatus,
    deleteEventRegistration,
    getInquiry,
    saveInquiry,
    downloadCsv,
    isOpenNow,
    todayIsoTaipei,
    formatDateTime,
    escapeHtml,
    isGoogleFormConfigured,
    isEventFormConfigured,
    buildLineShareUrl
  };
})();
