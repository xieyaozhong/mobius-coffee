(() => {
  'use strict';

  const KEYS = Object.freeze({
    MENU: 'mobiusCoffeeMenuV2',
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
      id: 'house-blend-beans',
      name: '自家烘焙配方豆（半磅）',
      en: 'House Blend 227g',
      category: 'beans',
      badge: 'Roastery',
      price: 420,
      priceNote: 'NT$ 420',
      description: '中深焙平衡調性，義式與手沖皆宜，在家也能重現店內溫暖香氣。',
      notes: ['中深焙', '黑巧堅果', '227g'],
      image: 'assets/photos/bean-bag.webp',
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
    if (!Array.isArray(saved) || !saved.length) return clone(DEFAULT_MENU);
    return saved;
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
