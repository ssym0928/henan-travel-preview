/* ==========================================================================
   豫行 · 河南旅行指南 — H5 预览站
   原生 JS / hash 路由 / 无依赖
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------ *
   * 数据与常量
   * ------------------------------------------------------------------ */

  var DATA = window.DATA || {};
  var SPOTS = DATA.SPOTS || [];
  var CITIES = DATA.CITIES || [];
  var ROUTES = DATA.ROUTES || [];
  var DISHES = DATA.DISHES || [];
  var TREASURES = DATA.TREASURES || [];
  var CULTURES = DATA.CULTURES || [];
  var CITY_ORDER = DATA.CITY_ORDER || CITIES.map(function (c) { return c.name; });
  var CATEGORIES = DATA.CATEGORIES || ['全部', '山水', '古迹', '博物馆', '古城', '乐园'];

  var CITY_PINYIN = {
    '郑州': 'zhengzhou',
    '洛阳': 'luoyang',
    '开封': 'kaifeng',
    '焦作': 'jiaozuo',
    '新乡': 'xinxiang',
    '安阳': 'anyang',
    '许昌': 'xuchang',
    '平顶山': 'pingdingshan',
    '济源': 'jiyuan',
    '信阳': 'xinyang'
  };

  var THEMES = [
    {
      name: '洛水丹霞', en: 'LUO RIVER', mood: '暖橘晚霞',
      bg: '#FFF9F5', bgSoft: '#FFF1E9', card: '#FFFFFF', border: '#F1E2D9',
      text: '#241A17', sub: '#7C6A62', faint: '#AB9A92',
      accent: '#E4572E', accentAlt: '#F2A65A',
      gradA: '#FF8A5B', gradB: '#D94F4F', gradC: '#6E2B4F',
      chip: '#F7EAE2', nav: '#FFFDFB'
    },
    {
      name: '嵩岳松涛', en: 'SONG MOUNTAIN', mood: '苍翠山野',
      bg: '#F5F8F4', bgSoft: '#EDF4EA', card: '#FFFFFF', border: '#DDE9D8',
      text: '#16241C', sub: '#5F7266', faint: '#8DA192',
      accent: '#2C7A57', accentAlt: '#86B98A',
      gradA: '#3C9169', gradB: '#5FA06A', gradC: '#0E3A2C',
      chip: '#E8F1E4', nav: '#FBFDFA'
    },
    {
      name: '汴京墨韵', en: 'INK OF BIANJING', mood: '青蓝水墨',
      bg: '#F3F6FB', bgSoft: '#E9EEF7', card: '#FFFFFF', border: '#DAE3F1',
      text: '#17202E', sub: '#5D6B80', faint: '#8B98AB',
      accent: '#2C4C7C', accentAlt: '#7FA3CC',
      gradA: '#35598C', gradB: '#7CA3CE', gradC: '#0F1D33',
      chip: '#E5EDF8', nav: '#FAFCFF'
    },
    {
      name: '黄河落日', en: 'YELLOW RIVER', mood: '鎏金暮色',
      bg: '#FDF8EE', bgSoft: '#F8EFDC', card: '#FFFFFF', border: '#EFE0C5',
      text: '#2A1E0F', sub: '#7A6647', faint: '#A89372',
      accent: '#C0721B', accentAlt: '#E6B15A',
      gradA: '#E08A2E', gradB: '#C0642B', gradC: '#4A2410',
      chip: '#F7EBD6', nav: '#FFFCF5'
    },
    {
      name: '樱雪青瓷', en: 'CELADON BLOSSOM', mood: '玫瑰青瓷',
      bg: '#FAF6F7', bgSoft: '#F4EDF0', card: '#FFFFFF', border: '#EBDEE4',
      text: '#241A20', sub: '#77636C', faint: '#A08C95',
      accent: '#A9557A', accentAlt: '#7FB6AE',
      gradA: '#B05C7A', gradB: '#C98C8C', gradC: '#4E3A52',
      chip: '#F3E7EC', nav: '#FDFAFC'
    }
  ];

  var RATE = {
    '经济': { hotel: 240, meal: 80, local: 30 },
    '舒适': { hotel: 380, meal: 120, local: 55 },
    '深度': { hotel: 620, meal: 200, local: 90 }
  };

  var ICONS = {
    back: '<path d="M15 4 7.5 12 15 20"/>',
    arrow: '<path d="M9 5l7 7-7 7"/>',
    search: '<circle cx="11" cy="11" r="6.4"/><path d="M16 16l4.2 4.2"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    star: '<path d="M12 3.4l2.55 5.17 5.7.83-4.13 4.02.98 5.68L12 16.42l-5.1 2.68.98-5.68L3.75 9.4l5.7-.83z"/>',
    heart: '<path d="M12 20.2S4.6 15.7 4.6 10.7A4.1 4.1 0 0 1 12 8a4.1 4.1 0 0 1 7.4 2.7c0 5-7.4 9.5-7.4 9.5Z"/>',
    map: '<path d="M9 4.2 3.6 6.4v13.4L9 17.6l6 2.2 5.4-2.2V4.2L15 6.4 9 4.2Z"/><path d="M9 4.2v13.4M15 6.4v13.4"/>',
    clock: '<circle cx="12" cy="12" r="8.2"/><path d="M12 7.4V12l3.1 1.9"/>',
    ticket: '<path d="M4 8.4A2.4 2.4 0 0 1 6.4 6h11.2A2.4 2.4 0 0 1 20 8.4v1.2a2.4 2.4 0 0 0 0 4.8v1.2a2.4 2.4 0 0 1-2.4 2.4H6.4A2.4 2.4 0 0 1 4 15.6v-1.2a2.4 2.4 0 0 0 0-4.8V8.4Z"/><path d="M14 8.4v7.2" stroke-dasharray="1.6 2.2"/>',
    bowl: '<path d="M3.8 11.5h16.4a8.2 8.2 0 0 1-16.4 0Z"/><path d="M7.4 7.2c0-1.6 1.1-1.8 1.1-3.2M12 7.2c0-1.6 1.1-1.8 1.1-3.2M16.6 7.2c0-1.6 1.1-1.8 1.1-3.2"/>',
    gift: '<rect x="3.8" y="8.4" width="16.4" height="4.2" rx="1.2"/><path d="M5.4 12.6V20h13.2v-7.4M12 8.4V20"/><path d="M12 8.4S9.6 3.6 7.4 5.1s1.9 3.3 4.6 3.3Zm0 0s2.4-4.8 4.6-3.3-1.9 3.3-4.6 3.3Z"/>',
    wallet: '<rect x="3.2" y="6.4" width="17.6" height="12.2" rx="2.6"/><path d="M3.2 10.2h17.6"/><circle cx="16.6" cy="14.6" r="1"/>',
    user: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.7-4 3.3-6 7-6s6.3 2 7 6"/>',
    users: '<circle cx="9" cy="8.5" r="3.1"/><path d="M3 19c.6-3.5 2.9-5.2 6-5.2s5.4 1.7 6 5.2"/><path d="M15.4 5.9a3 3 0 0 1 0 5.6M17 14c2.1.5 3.5 2.2 4 5"/>',
    home: '<path d="M4 11 12 4l8 7v9H4v-9Z"/><path d="M9.6 20v-5.6h4.8V20"/>',
    route: '<circle cx="6" cy="6" r="2.2"/><circle cx="18" cy="18" r="2.2"/><path d="M8.2 6h5.1a3.5 3.5 0 0 1 0 7h-3a3.5 3.5 0 0 0 0 7h5.5"/>',
    chart: '<path d="M4.5 19.5V5"/><path d="M4.5 19.5H20"/><path d="M8.5 16v-5M13 16V8M17.5 16v-3"/>',
    mountain: '<path d="M3 19h18L14.4 6.2l-3.3 5.4-1.8-2.6L3 19Z"/><path d="m11.4 11.9 1.5 1.8 1.5-1.8"/>',
    water: '<path d="M3.2 9.2c2-2 3.6-2 5.6 0s3.6 2 5.6 0 3.6-2 5.6 0M3.2 15c2-2 3.6-2 5.6 0s3.6 2 5.6 0 3.6-2 5.6 0"/>',
    fire: '<path d="M12 3s5 4.6 5 9a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 1-2 1-5 1-7.5Z"/>',
    coin: '<circle cx="12" cy="12" r="8"/><path d="M9 8.8l3 3.2 3-3.2M12 12v5M9.6 13.8h4.8"/>',
    calendar: '<rect x="4" y="5.5" width="16" height="15" rx="2.6"/><path d="M8 3.5v4M16 3.5v4M4 10h16M8.5 14h2M13.5 14h2"/>',
    pin: '<path d="M12 21s6-5.1 6-10a6 6 0 1 0-12 0c0 4.9 6 10 6 10Z"/><circle cx="12" cy="11" r="2.2"/>',
    check: '<path d="M5 12.5l4.2 4.2L19 6.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    spark: '<path d="M12 3.5l1.7 5.4 5.4 1.7-5.4 1.7L12 17.7l-1.7-5.4-5.4-1.7 5.4-1.7L12 3.5Z"/>',
    trash: '<path d="M4.5 7h15M9.2 7V4.8h5.6V7M6.4 7l.9 12.2h9.4L17.6 7M10 10.8v5.4M14 10.8v5.4"/>',
    compass: '<circle cx="12" cy="12" r="8.4"/><path d="M15.6 8.4 13.7 13.7 8.4 15.6l1.9-5.3 5.3-1.9Z"/>',
    car: '<path d="M4 16v-3.8l1.9-4.6h12.2L20 12.2V16"/><rect x="4" y="16" width="16" height="3.2" rx="1.2"/><circle cx="7.6" cy="19.4" r="1.2"/><circle cx="16.4" cy="19.4" r="1.2"/><path d="M4 12.2h16"/>',
    info: '<circle cx="12" cy="12" r="8.2"/><path d="M12 11v5M12 7.8v.4"/>',
    scroll: '<path d="M7 4h10a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/><path d="M9 8.5h6M9 12h6M9 15.5h4"/>',
    layers: '<path d="m12 3.5 8.5 4.4L12 12.3 3.5 7.9 12 3.5Z"/><path d="m4.5 12.2 7.5 3.9 7.5-3.9M4.5 16.3 12 20.2l7.5-3.9"/>',
    leaf: '<path d="M20 4c-8 0-14 4-14 10a5.5 5.5 0 0 0 5.5 5.5C17.5 19.5 20 13 20 4Z"/><path d="M4 21c2.5-5 6-8.5 11-10.5"/>',
    camera: '<path d="M4 8.5h3l1.4-2.2h7.2L17 8.5h3v10.2H4V8.5Z"/><circle cx="12" cy="13.4" r="3.2"/>',
    flag: '<path d="M6 21V4M6 4.8h11l-2 3.6 2 3.6H6"/>',
    arrowUpRight: '<path d="M7 17 17 7M9 7h8v8"/>'
  };

  var IMG = {
    spot: function (id) { return 'img/spot_' + id + '.jpg'; },
    city: function (name) { return 'img/city_' + (CITY_PINYIN[name] || 'zhengzhou') + '.jpg'; },
    food: function (id) { return 'img/food_' + id + '.jpg'; },
    spec: function (id) { return 'img/spec_' + id + '.jpg'; },
    culture: function (file) { return file ? 'img/' + file + '.jpg' : ''; }
  };

  var HERO_IDS = ['yuntaishan', 'longmenshiku', 'laojunshan', 'qingmingshangheyuan'];

  /* ------------------------------------------------------------------ *
   * 基础工具
   * ------------------------------------------------------------------ */

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }

  function $all(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function clamp(n, min, max) {
    n = Number(n) || 0;
    return Math.max(min, Math.min(max, n));
  }

  function formatMoney(value) {
    var n = Math.round(Number(value) || 0);
    var neg = n < 0;
    n = Math.abs(n);
    var s = String(n);
    var out = '';
    var count = 0;
    for (var i = s.length - 1; i >= 0; i--) {
      out = s.charAt(i) + out;
      count++;
      if (count % 3 === 0 && i > 0) {
        out = ',' + out;
      }
    }
    return (neg ? '-' : '') + out;
  }

  function durationLabel(minutes) {
    var m = Math.max(0, Math.round(Number(minutes) || 0));
    if (m === 0) {
      return '—';
    }
    if (m >= 60) {
      var h = Math.round((m / 60) * 10) / 10;
      return (h % 1 === 0 ? h.toFixed(0) : h.toFixed(1)) + ' 小时';
    }
    return m + ' 分钟';
  }

  function dayHoursLabel(minutes) {
    var h = Math.round(((Number(minutes) || 0) / 60) * 10) / 10;
    return (h % 1 === 0 ? h.toFixed(0) : h.toFixed(1)) + ' 小时';
  }

  function minutesOf(clock) {
    if (!clock || clock.length < 4) {
      return 0;
    }
    var parts = clock.split(':');
    return (parseInt(parts[0], 10) || 0) * 60 + (parseInt(parts[1], 10) || 0);
  }

  function formatClock(minutes) {
    var m = ((Math.round(minutes) % 1440) + 1440) % 1440;
    return pad2(Math.floor(m / 60)) + ':' + pad2(m % 60);
  }

  function itemMinutes(item) {
    var start = minutesOf(item.start);
    var end = minutesOf(item.end);
    if (end < start) {
      end += 1440;
    }
    return Math.max(0, end - start);
  }

  var WEEKDAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

  function formatDateCN(ts) {
    var d = new Date(ts);
    return (d.getMonth() + 1) + '月' + d.getDate() + '日';
  }

  function weekdayCN(ts) {
    return WEEKDAYS[new Date(ts).getDay()];
  }

  function fullDateCN(ts) {
    var d = new Date(ts);
    return d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日';
  }

  function dateRangeLabel(startAt, days) {
    var n = Math.max(0, (days || 1) - 1);
    var first = startAt;
    var last = startAt + n * 86400000;
    if (n === 0) {
      return formatDateCN(first);
    }
    return formatDateCN(first) + ' - ' + formatDateCN(last);
  }

  function dayTimestamp(startAt, index) {
    return startAt + (Math.max(1, index) - 1) * 86400000;
  }

  function hashNum(str) {
    var h = 0;
    var s = String(str || '');
    for (var i = 0; i < s.length; i++) {
      h = (h * 31 + s.charCodeAt(i)) | 0;
    }
    return Math.abs(h);
  }

  function mixHex(a, b, t) {
    var ca = hexToRgb(a);
    var cb = hexToRgb(b);
    if (!ca || !cb) {
      return a;
    }
    return rgbToHex(
      ca.r + (cb.r - ca.r) * t,
      ca.g + (cb.g - ca.g) * t,
      ca.b + (cb.b - ca.b) * t
    );
  }

  function hexToRgb(hex) {
    var h = String(hex || '').replace('#', '').trim();
    if (h.length === 3) {
      h = h.charAt(0) + h.charAt(0) + h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2);
    }
    if (h.length !== 6) {
      return null;
    }
    return {
      r: parseInt(h.substring(0, 2), 16),
      g: parseInt(h.substring(2, 4), 16),
      b: parseInt(h.substring(4, 6), 16)
    };
  }

  function rgbToHex(r, g, b) {
    function part(v) {
      var n = Math.round(Math.max(0, Math.min(255, v)));
      var s = n.toString(16).toUpperCase();
      return s.length === 1 ? '0' + s : s;
    }
    return '#' + part(r) + part(g) + part(b);
  }

  function rgba(hex, alpha) {
    var c = hexToRgb(hex);
    if (!c) {
      return 'rgba(0,0,0,' + alpha + ')';
    }
    return 'rgba(' + c.r + ',' + c.g + ',' + c.b + ',' + alpha + ')';
  }

  function icon(name, cls) {
    return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONS[name] || '') + '</svg>';
  }

  function media(src, alt, cls) {
    var initial = alt ? String(alt).charAt(0) : '豫';
    var fb = 'fb-' + (hashNum(alt || 'henan') % 4);
    return '<div class="media ' + (cls || '') + '">' +
      '<span class="media-fb ' + fb + '" aria-hidden="true"><span>' + esc(initial) + '</span></span>' +
      '<img src="' + esc(src) + '" alt="' + esc(alt || '') + '" loading="lazy" decoding="async" ' +
      'onerror="this.style.display=\'none\';this.parentNode.classList.add(\'img-fail\')">' +
      '</div>';
  }

  function mediaOrNothing(src, alt, cls) {
    if (!src) {
      var initial = alt ? String(alt).charAt(0) : '豫';
      var fb = 'fb-' + (hashNum(alt || 'henan') % 4);
      return '<div class="media ' + (cls || '') + '">' +
        '<span class="media-fb ' + fb + '" aria-hidden="true"><span>' + esc(initial) + '</span></span>' +
        '</div>';
    }
    return media(src, alt, cls);
  }

  function readJSON(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      if (!raw) {
        return fallback;
      }
      var value = JSON.parse(raw);
      return value == null ? fallback : value;
    } catch (err) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      return false;
    }
  }

  function findSpot(id) {
    for (var i = 0; i < SPOTS.length; i++) {
      if (SPOTS[i].id === id) {
        return SPOTS[i];
      }
    }
    return null;
  }

  function findCity(name) {
    for (var i = 0; i < CITIES.length; i++) {
      if (CITIES[i].name === name) {
        return CITIES[i];
      }
    }
    return null;
  }

  function findCulture(city) {
    for (var i = 0; i < CULTURES.length; i++) {
      if (CULTURES[i].city === city) {
        return CULTURES[i];
      }
    }
    return null;
  }

  function findDishByCity(city) {
    for (var i = 0; i < DISHES.length; i++) {
      if (DISHES[i].city === city) {
        return DISHES[i];
      }
    }
    return DISHES[0] || null;
  }

  function findDish(id) {
    for (var i = 0; i < DISHES.length; i++) {
      if (DISHES[i].id === id) {
        return DISHES[i];
      }
    }
    return null;
  }

  function findTreasure(id) {
    for (var i = 0; i < TREASURES.length; i++) {
      if (TREASURES[i].id === id) {
        return TREASURES[i];
      }
    }
    return null;
  }

  function findRoute(id) {
    for (var i = 0; i < ROUTES.length; i++) {
      if (ROUTES[i].id === id) {
        return ROUTES[i];
      }
    }
    return null;
  }

  function cityRank(city) {
    var i = CITY_ORDER.indexOf(city);
    return i < 0 ? 99 : i;
  }

  function unique(list) {
    var out = [];
    for (var i = 0; i < list.length; i++) {
      if (out.indexOf(list[i]) < 0) {
        out.push(list[i]);
      }
    }
    return out;
  }

  /* ------------------------------------------------------------------ *
   * 主题
   * ------------------------------------------------------------------ */

  var state = {
    theme: 0,
    route: null,
    favorites: readJSON('henan_favs', []),
    trips: readJSON('henan_trips', []),
    planner: freshPlanner(),
    currentPlan: null,
    ui: {},
    heroTimer: null,
    toastTimer: null
  };

  if (!Array.isArray(state.favorites)) {
    state.favorites = [];
  }
  state.favorites = state.favorites.filter(function (id) {
    return !!findSpot(id);
  });
  if (!Array.isArray(state.trips)) {
    state.trips = [];
  }
  state.trips = state.trips.filter(function (t) {
    return !!(t && t.id && t.days && t.budget);
  });

  function freshPlanner() {
    return {
      step: 1,
      cities: [],
      spotIds: [],
      days: 3,
      pace: '标准',
      budget: '舒适',
      travelers: 2,
      start: '08:30',
      routeId: '',
      routeTitle: '',
      routeSubtitle: '',
      appliedRoute: ''
    };
  }

  function currentAccent() {
    return THEMES[state.theme] ? THEMES[state.theme].accent : THEMES[0].accent;
  }

  function applyTheme(index, persist) {
    var i = clamp(index, 0, THEMES.length - 1);
    var t = THEMES[i];
    var root = document.documentElement;
    var vars = {
      '--bg': t.bg,
      '--bg-soft': t.bgSoft,
      '--card': t.card,
      '--border': t.border,
      '--text': t.text,
      '--sub': t.sub,
      '--faint': t.faint,
      '--accent': t.accent,
      '--accent-alt': t.accentAlt,
      '--grad-a': t.gradA,
      '--grad-b': t.gradB,
      '--grad-c': t.gradC,
      '--chip': t.chip,
      '--nav': t.nav,
      '--hero-text': '#FFF8F2',
      '--hero-sub': '#FFDFD0',
      '--accent-08': rgba(t.accent, 0.08),
      '--accent-12': rgba(t.accent, 0.12),
      '--accent-18': rgba(t.accent, 0.18),
      '--accent-25': rgba(t.accent, 0.25),
      '--accent-35': rgba(t.accent, 0.35),
      '--bg-92': rgba(t.bg, 0.92),
      '--nav-92': rgba(t.nav, 0.92),
      '--shadow-color': rgba(t.accent, 0.18),
      '--chart-1': t.accent,
      '--chart-2': mixHex(t.accent, '#FFFFFF', 0.6),
      '--chart-3': mixHex(t.accent, '#000000', 0.34),
      '--chart-4': t.accentAlt,
      '--city-accent': t.accent,
      '--city-soft': rgba(t.accent, 0.12)
    };
    Object.keys(vars).forEach(function (key) {
      root.style.setProperty(key, vars[key]);
    });
    state.theme = i;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', t.bg);
    }
    if (persist) {
      writeJSON('henan_theme', i);
    }
  }

  /* ------------------------------------------------------------------ *
   * 路由
   * ------------------------------------------------------------------ */

  function parseRoute() {
    var raw = window.location.hash ? window.location.hash.slice(1) : '';
    if (!raw) {
      return { name: 'discover', tab: 'discover', query: {} };
    }
    var qIndex = raw.indexOf('?');
    var path = qIndex >= 0 ? raw.slice(0, qIndex) : raw;
    var queryString = qIndex >= 0 ? raw.slice(qIndex + 1) : '';
    var query = {};
    if (queryString) {
      queryString.split('&').forEach(function (pair) {
        if (!pair) {
          return;
        }
        var eq = pair.indexOf('=');
        var key = eq >= 0 ? pair.slice(0, eq) : pair;
        var value = eq >= 0 ? pair.slice(eq + 1) : '';
        try {
          query[decodeURIComponent(key)] = decodeURIComponent(value);
        } catch (err) {
          query[key] = value;
        }
      });
    }
    var parts = [];
    path.split('/').forEach(function (part) {
      if (!part) {
        return;
      }
      try {
        parts.push(decodeURIComponent(part));
      } catch (err) {
        parts.push(part);
      }
    });
    var head = parts[0] || 'discover';
    var route = { name: head, query: query, tab: 'discover', raw: raw };
    if (head === 'city') {
      route.city = parts[1] || '';
    } else if (head === 'spot') {
      route.id = parts[1] || '';
    } else if (head === 'trip') {
      route.id = parts[1] || '';
      route.tab = 'trips';
    } else if (head === 'plan') {
      route.tab = 'plan';
    } else if (head === 'trips') {
      route.tab = 'trips';
    } else if (head === 'me') {
      route.tab = 'me';
    } else if (head === 'stats') {
      route.tab = 'me';
    } else if (head === 'favorites') {
      route.tab = 'me';
    } else if (head === 'taste') {
      route.tab = 'discover';
    } else if (head === 'discover') {
      route.tab = 'discover';
    } else {
      route.tab = '';
    }
    return route;
  }

  function navigate(hash) {
    if (window.location.hash === hash) {
      render();
      return;
    }
    window.location.hash = hash;
  }

  function setActiveTab(tab) {
    $all('.tab').forEach(function (el) {
      var isActive = el.getAttribute('data-tab') === tab;
      el.classList.toggle('active', isActive);
      if (isActive) {
        el.setAttribute('aria-current', 'page');
      } else {
        el.removeAttribute('aria-current');
      }
    });
  }

  function showToast(message) {
    var toast = document.getElementById('toast');
    if (!toast) {
      return;
    }
    toast.textContent = message;
    toast.classList.add('show');
    if (state.toastTimer) {
      clearTimeout(state.toastTimer);
    }
    state.toastTimer = setTimeout(function () {
      toast.classList.remove('show');
    }, 1900);
  }

  /* ------------------------------------------------------------------ *
   * 公共渲染片段
   * ------------------------------------------------------------------ */

  function secHead(title, sub, more) {
    return '<div class="sec-head">' +
      '<div class="sec-heading"><span class="sec-bar"></span><div>' +
      '<h2 class="sec-title">' + esc(title) + '</h2>' +
      (sub ? '<p class="sec-sub">' + esc(sub) + '</p>' : '') +
      '</div></div>' + (more || '') + '</div>';
  }

  function ratingMark(rating) {
    return '<span class="rating">' + icon('star') + (Number(rating) || 0).toFixed(1) + '</span>';
  }

  function priceMark(price) {
    return price === 0 ? '<span class="price">免费</span>' : '<span class="price">¥' + Number(price || 0) + '</span>';
  }

  function spotRow(spot, options) {
    var opts = options || {};
    if (!spot) {
      return '';
    }
    var tags = '';
    if (!opts.compact && spot.tags && spot.tags.length) {
      tags = '<div class="spot-row-tags">' + spot.tags.slice(0, 2).map(function (tag) {
        return '<span class="tag">' + esc(tag) + '</span>';
      }).join('') + '</div>';
    }
    return '<article class="spot-row tappable' + (opts.compact ? ' spot-row--compact' : '') + '" ' +
      'data-action="go-spot" data-id="' + esc(spot.id) + '">' +
      media(IMG.spot(spot.id), spot.name, 'spot-thumb') +
      '<div class="spot-row-body">' +
      '<div class="spot-row-top"><h3>' + esc(spot.name) + '</h3>' + ratingMark(spot.rating) + '</div>' +
      '<p class="spot-row-meta">' + esc(spot.city) + ' · ' + esc(spot.category) + ' · ' + esc(spot.level) + '</p>' +
      tags +
      '<div class="spot-row-foot">' + priceMark(spot.price) +
      '<span class="dur">' + icon('clock') + durationLabel(spot.durationMin) + '</span></div>' +
      '</div></article>';
  }

  function featureCard(spot) {
    return '<article class="feature-card tappable" data-action="go-spot" data-id="' + esc(spot.id) + '">' +
      media(IMG.spot(spot.id), spot.name, 'feature-media') +
      '<div class="feature-shade"></div>' +
      '<div class="feature-copy">' +
      '<div class="feature-top"><span class="feature-city">' + esc(spot.city) + '</span>' + ratingMark(spot.rating) + '</div>' +
      '<h3>' + esc(spot.name) + '</h3>' +
      '<p>' + esc(spot.summary) + '</p>' +
      '<div class="feature-tags">' + (spot.tags || []).slice(0, 3).map(function (tag) {
        return '<span>' + esc(tag) + '</span>';
      }).join('') + '</div>' +
      '</div></article>';
  }

  function cityCard(city) {
    return '<article class="city-card tappable" data-action="go-city" data-city="' + esc(city.name) + '">' +
      media(IMG.city(city.name), city.name, 'city-thumb') +
      '<div class="city-body">' +
      '<div class="city-name">' + esc(city.name) + '</div>' +
      '<div class="city-label">' + esc(city.label) + '</div>' +
      '<div class="city-food">' + esc(city.food) + '</div>' +
      '</div></article>';
  }

  function tasteMini(dish) {
    return '<article class="taste-mini tappable" data-action="go-taste">' +
      media(IMG.food(dish.id), dish.name, 'taste-mini-media') +
      '<div class="taste-mini-body">' +
      '<h4>' + esc(dish.name) + '</h4>' +
      '<div class="taste-mini-meta">' + esc(dish.city) + ' · ' + esc(dish.kind) + '</div>' +
      '<div class="taste-mini-foot">' + priceMark(dish.price) +
      '<span class="spicy" aria-label="辣度">' + spicyDots(dish.spicy) + '</span></div>' +
      '</div></article>';
  }

  function routeCard(route) {
    var first = findSpot(route.spotIds[0]);
    var image = first ? IMG.spot(first.id) : IMG.city(route.cities[0]);
    return '<article class="route-card tappable" data-action="route-plan" data-id="' + esc(route.id) + '">' +
      media(image, route.title, 'route-media') +
      '<div class="route-shade"></div>' +
      '<div class="route-copy">' +
      '<span class="route-mood">' + esc(route.mood) + ' · ' + route.days + ' 天</span>' +
      '<h3>' + esc(route.title) + '</h3>' +
      '<p>' + esc(route.subtitle) + '</p>' +
      '<div class="route-foot"><span>' + route.spotIds.length + ' 处景点 · ' + route.cities.length + ' 座城</span><b>带进规划 ' + icon('arrow') + '</b></div>' +
      '</div></article>';
  }

  function spicyDots(level) {
    var n = clamp(level, 0, 3);
    var dots = '';
    for (var i = 0; i < 3; i++) {
      dots += '<i class="' + (i < n ? '' : 'off') + '"></i>';
    }
    return dots;
  }

  function spicyLabel(level) {
    var names = ['不辣', '微辣', '中辣', '重辣'];
    return names[clamp(level, 0, 3)];
  }

  /* ------------------------------------------------------------------ *
   * 中原城市地图
   * ------------------------------------------------------------------ */

  function mapSvg() {
    var outline = DATA.HENAN_OUTLINE || [];
    var points = [];
    for (var i = 0; i + 1 < outline.length; i += 2) {
      points.push(outline[i].toFixed(4) + ',' + outline[i + 1].toFixed(4));
    }
    var aspect = Number(DATA.GEO_ASPECT) || 1.0481;
    var pad = 0.065;
    var w = 1 + pad * 2;
    var h = w * aspect;
    var viewBox = (-pad).toFixed(4) + ' ' + (-pad).toFixed(4) + ' ' + w.toFixed(4) + ' ' + h.toFixed(4);
    var rivers = (DATA.MAP_LINES || []).map(function (river) {
      var pts = [];
      for (var j = 0; j + 1 < river.points.length; j += 2) {
        pts.push(river.points[j].toFixed(4) + ',' + river.points[j + 1].toFixed(4));
      }
      return '<polyline class="map-river' + (river.width < 2 ? ' map-river--small' : '') + '" points="' + pts.join(' ') + '"></polyline>' +
        '<text class="map-water-label" x="' + river.labelX + '" y="' + river.labelY + '" text-anchor="middle">' + esc(river.name) + '</text>';
    }).join('');
    var ridgePoints = [-0.5, -0.32, -0.16, 0, 0.16, 0.32, 0.5];
    var ridgeY = [0.008, -0.012, 0.004, -0.016, 0.004, -0.012, 0.008];
    var ridges = (DATA.MAP_RIDGES || []).map(function (ridge) {
      var d = 'M';
      for (var k = 0; k < ridgePoints.length; k++) {
        d += (k === 0 ? ' ' : ' L ') + (ridgePoints[k] * ridge.width).toFixed(4) + ' ' + ridgeY[k].toFixed(4);
      }
      return '<path class="map-ridge" d="' + d + '" transform="translate(' + ridge.x + ' ' + ridge.y + ') rotate(' + (ridge.angle || 0) + ')"></path>' +
        '<text class="map-ridge-label" x="' + ridge.x + '" y="' + (ridge.y + 0.045) + '" text-anchor="middle">' + esc(ridge.name) + '</text>';
    }).join('');
    var neighbors = (DATA.MAP_NEIGHBORS || []).map(function (n) {
      return '<text class="map-neighbor" x="' + n.x + '" y="' + n.y + '" text-anchor="middle">' + esc(n.name) + '</text>';
    }).join('');
    var cities = (DATA.MAP_CITIES || []).map(function (c) {
      var anchor = c.anchor || 'r';
      var dx = 0.019;
      var dy = 0.008;
      var textAnchor = 'start';
      if (anchor === 'rt') {
        dy = -0.01;
      } else if (anchor === 'rb') {
        dy = 0.028;
      } else if (anchor === 'lt') {
        dx = -0.019;
        dy = -0.01;
        textAnchor = 'end';
      } else if (anchor === 'lb') {
        dx = -0.019;
        dy = 0.028;
        textAnchor = 'end';
      } else if (anchor === 'b') {
        dx = 0;
        dy = 0.036;
        textAnchor = 'middle';
      }
      var cls = 'map-city' + (c.selectable ? ' is-selectable' : '');
      var action = c.selectable ? ' data-action="map-city" data-city="' + esc(c.name) + '"' : '';
      return '<g class="' + cls + '"' + action + ' transform="translate(' + c.x + ' ' + c.y + ')">' +
        '<circle class="map-halo" r="0.022"></circle>' +
        '<circle class="map-ring" r="0.017"></circle>' +
        '<circle class="map-dot" r="0.008"></circle>' +
        '<text class="map-label" x="' + dx + '" y="' + dy + '" text-anchor="' + textAnchor + '">' + esc(c.name) + '</text>' +
        '<circle class="map-hit" r="0.03" fill="transparent"></circle>' +
        '</g>';
    }).join('');
    return '<svg class="map-svg" viewBox="' + viewBox + '" role="img" aria-label="河南城市示意地图" preserveAspectRatio="xMidYMid meet">' +
      '<polygon class="map-province" points="' + points.join(' ') + '"></polygon>' +
      rivers + ridges + neighbors + cities +
      '</svg>';
  }

  function cityStripHtml(name) {
    var city = findCity(name);
    if (!city) {
      return '';
    }
    return '<div class="map-strip-top">' +
      '<div class="map-strip-name">' + esc(city.name) + '<span class="map-strip-label">' + esc(city.label) + '</span></div>' +
      '<button class="map-strip-close" data-action="map-close" aria-label="关闭城市名片">' + icon('close') + '</button>' +
      '</div>' +
      '<div class="map-strip-meta">' +
      '<span>' + icon('calendar') + '宜游 ' + esc(city.season) + '</span>' +
      '<span>' + icon('bowl') + esc(city.food) + '</span>' +
      '</div>' +
      '<div class="map-strip-actions">' +
      '<button class="btn btn-primary btn-sm" data-action="go-city" data-city="' + esc(city.name) + '">' + icon('scroll') + '城市文化</button>' +
      '<button class="btn btn-outline btn-sm" data-action="city-all-spots" data-city="' + esc(city.name) + '">' + icon('map') + '全部景点</button>' +
      '</div>';
  }

  function selectMapCity(name) {
    state.ui.mapCity = name;
    $all('.map-city').forEach(function (node) {
      node.classList.toggle('is-active', node.getAttribute('data-city') === name);
    });
    var strip = document.getElementById('mapStrip');
    if (!strip) {
      return;
    }
    strip.innerHTML = cityStripHtml(name);
    strip.classList.remove('is-hidden');
    strip.classList.remove('pop');
    void strip.offsetWidth;
    strip.classList.add('pop');
    setTimeout(function () {
      if (strip && strip.scrollIntoView) {
        strip.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }, 60);
  }

  /* ------------------------------------------------------------------ *
   * 发现页
   * ------------------------------------------------------------------ */

  function heroSlides(heroSpots) {
    return heroSpots.map(function (spot, index) {
      return '<div class="hero-slide' + (index === 0 ? ' active' : '') + '">' +
        media(IMG.spot(spot.id), spot.name) +
        '</div>';
    }).join('');
  }

  function heroCopyHtml(spot) {
    var summary = spot.summary || '';
    if (summary.length > 46) {
      summary = summary.slice(0, 46) + '…';
    }
    return '<span class="hero-kicker">中原精选 · ' + esc(spot.city) + '</span>' +
      '<h1 class="hero-title">' + esc(spot.name) + '</h1>' +
      '<p class="hero-sub">' + esc(summary) + '</p>' +
      '<div class="hero-meta">' +
      '<span class="hero-chip">' + icon('star') + (Number(spot.rating) || 0).toFixed(1) + '</span>' +
      '<span class="hero-chip">' + icon('ticket') + (spot.price === 0 ? '免费' : '¥' + spot.price) + '</span>' +
      '<span class="hero-chip">' + icon('clock') + durationLabel(spot.durationMin) + '</span>' +
      '<span class="hero-chip">' + icon('mountain') + esc(spot.level) + '</span>' +
      '</div>';
  }

  function pageDiscover(route) {
    var heroSpots = HERO_IDS.map(findSpot).filter(Boolean);
    if (heroSpots.length < 4) {
      heroSpots = SPOTS.slice(0, 4);
    }
    var featured = SPOTS.slice().sort(function (a, b) {
      return b.rating - a.rating;
    }).slice(0, 6);
    var cityQuery = route.query && route.query.city ? route.query.city : '';
    if (cityQuery && !findCity(cityQuery)) {
      cityQuery = '';
    }
    state.ui = {
      query: '',
      category: '全部',
      city: cityQuery,
      slide: 0,
      mapCity: ''
    };
    var currentSpots = filterSpots();
    var heroDots = heroSpots.map(function (spot, index) {
      return '<button class="hero-dot' + (index === 0 ? ' active' : '') + '" data-action="slide" data-index="' + index + '" aria-label="第 ' + (index + 1) + ' 张精选"></button>';
    }).join('');
    var html = '<div class="page discover-page">' +
      '<div class="hero-carousel" id="heroCarousel" data-action="go-spot" data-id="' + esc(heroSpots[0].id) + '">' +
      heroSlides(heroSpots) +
      '<div class="hero-shade"></div>' +
      '<div class="hero-top"><span class="hero-brand"><span class="hero-brand-dot"></span>豫行 · 河南旅行指南</span>' +
      '<span class="hero-pill">中原五色</span></div>' +
      '<div class="hero-copy" id="heroCopy">' + heroCopyHtml(heroSpots[0]) + '</div>' +
      '<div class="hero-dots" id="heroDots">' + heroDots + '</div>' +
      '<span class="hero-count" id="heroCount">01 / ' + pad2(heroSpots.length) + '</span>' +
      '</div>' +

      '<div class="search-wrap">' +
      '<div class="search-shell">' +
      '<div class="search-bar">' +
      '<span class="search-icon">' + icon('search') + '</span>' +
      '<input id="spotSearch" class="search-input" type="text" inputmode="search" enterkeyhint="search" autocomplete="off" ' +
      'placeholder="搜景点、城市或标签，如「石窟」" aria-label="搜索景点">' +
      '<button class="search-clear" id="searchClear" data-action="search-clear" aria-label="清空搜索" hidden>' + icon('close') + '</button>' +
      '</div>' +
      '<div class="search-panel" id="searchPanel" hidden></div>' +
      '</div></div>' +

      '<section class="sec sec--first">' +
      secHead('精选目的地', '评分与口碑都在线的 6 处中原风景', '<span class="sec-more">共 ' + featured.length + ' 处</span>') +
      '<div class="rail">' + featured.map(featureCard).join('') + '</div>' +
      '</section>' +

      '<section class="sec">' +
      secHead('按城市出发', '10 座城，各有各的四字气质') +
      '<div class="rail rail--cities">' + CITIES.map(cityCard).join('') + '</div>' +
      '</section>' +

      '<section class="sec">' +
      secHead('中原味道', '从一碗汤开始认识河南', '<button class="sec-more" data-action="go-taste">全部味道' + icon('arrow') + '</button>') +
      '<div class="rail">' + DISHES.map(tasteMini).join('') + '</div>' +
      '</section>' +

      '<section class="sec">' +
      secHead('主题路线', '三条现成线路，一键带进规划') +
      '<div class="rail">' + ROUTES.map(routeCard).join('') + '</div>' +
      '</section>' +

      '<section class="sec" id="mapSection">' +
      secHead('中原城市地图', '点一座城，看它的文化与手艺', '<span class="sec-more">10 城可点</span>') +
      '<div class="map-card">' +
      '<div class="map-stage">' + mapSvg() + '</div>' +
      '<div class="map-foot"><div class="map-legend">' +
      '<span><i class="legend-dot"></i>城市</span>' +
      '<span><i class="legend-water"></i>河流</span>' +
      '<span><i class="legend-ridge"></i>山脉</span>' +
      '</div><span>示意图 · 非精确比例</span></div>' +
      '<div class="map-strip is-hidden" id="mapStrip"></div>' +
      '</div>' +
      '</section>' +

      '<section class="sec" id="spotSection">' +
      secHead('中原胜景', '按分类筛选，或搜索你想去的地方', '<span class="sec-more" id="spotCount">' + currentSpots.length + ' 处</span>') +
      '<div class="filter-row' + (cityQuery ? ' on' : '') + '" id="cityFilterRow">' +
      '<span class="filter-pill">' + icon('pin') + '<span id="cityFilterName">' + esc(cityQuery) + '</span>' +
      '<button data-action="clear-city-filter" aria-label="清除城市筛选">' + icon('close') + '</button></span>' +
      '<span class="filter-note">已套用城市筛选</span>' +
      '</div>' +
      '<div class="chips" id="catChips">' + CATEGORIES.map(function (cat) {
        return '<button class="chip' + (cat === '全部' ? ' active' : '') + '" data-action="chip-cat" data-cat="' + esc(cat) + '">' +
          (cat === '全部' ? icon('compass') : '') + esc(cat) + '</button>';
      }).join('') + '</div>' +
      '<div class="spot-list" id="spotList">' + (currentSpots.length ? currentSpots.map(function (spot) {
        return spotRow(spot);
      }).join('') : spotEmptyHtml()) + '</div>' +
      '<div class="list-note">价格与开放时间来自 App 数据层，仅作行程参考</div>' +
      '</section>' +
      '</div>';
    return { html: html, title: '发现', tab: 'discover' };
  }

  function spotEmptyHtml() {
    return '<div class="empty">' +
      '<div class="empty-art">' + icon('search') + '</div>' +
      '<div class="empty-title">没有找到匹配的景点</div>' +
      '<p class="empty-desc">换个关键词，或清空筛选看看全部 ' + SPOTS.length + ' 处中原风景。</p>' +
      '<button class="btn btn-soft btn-sm" data-action="reset-filters">清空筛选</button>' +
      '</div>';
  }

  function filterSpots() {
    var q = String(state.ui.query || '').trim().toLowerCase();
    var category = state.ui.category || '全部';
    var city = state.ui.city || '';
    return SPOTS.filter(function (spot) {
      if (category !== '全部' && spot.category !== category) {
        return false;
      }
      if (city && spot.city !== city) {
        return false;
      }
      if (!q) {
        return true;
      }
      var haystack = (spot.name + ' ' + spot.city + ' ' + (spot.tags || []).join(' ')).toLowerCase();
      return haystack.indexOf(q) >= 0;
    });
  }

  function renderSpotList() {
    var list = document.getElementById('spotList');
    if (!list) {
      return;
    }
    var spots = filterSpots();
    list.innerHTML = spots.length ? spots.map(function (spot) {
      return spotRow(spot);
    }).join('') : spotEmptyHtml();
    var count = document.getElementById('spotCount');
    if (count) {
      count.textContent = spots.length + ' 处';
    }
  }

  function renderSearchPanel() {
    var input = document.getElementById('spotSearch');
    var panel = document.getElementById('searchPanel');
    var clear = document.getElementById('searchClear');
    if (!input || !panel) {
      return;
    }
    var q = String(state.ui.query || '').trim();
    if (clear) {
      clear.hidden = q.length === 0;
    }
    if (!q) {
      panel.hidden = true;
      panel.innerHTML = '';
      return;
    }
    var spots = filterSpots();
    var rows = spots.slice(0, 5).map(function (spot) {
      return '<div class="search-row" data-action="go-spot" data-id="' + esc(spot.id) + '">' +
        media(IMG.spot(spot.id), spot.name, 'search-row-media') +
        '<div class="search-row-main"><div class="search-row-name">' + esc(spot.name) + '</div>' +
        '<div class="search-row-meta">' + esc(spot.city) + ' · ' + esc(spot.category) + ' · ' + esc(spot.level) + '</div></div>' +
        '<span class="search-row-go">' + icon('arrow') + '</span>' +
        '</div>';
    }).join('');
    panel.innerHTML = '<div class="search-panel-head">找到 ' + spots.length + ' 处 · 实时筛选</div>' +
      (rows || '<div class="search-empty">没有匹配的景点，换个关键词试试</div>') +
      (spots.length ? '<button class="search-all" data-action="search-all"><span>查看全部 ' + spots.length + ' 个结果</span>' + icon('arrow') + '</button>' : '');
    panel.hidden = false;
  }

  function refreshCityFilter() {
    var row = document.getElementById('cityFilterRow');
    var name = document.getElementById('cityFilterName');
    if (row) {
      row.classList.toggle('on', !!state.ui.city);
    }
    if (name) {
      name.textContent = state.ui.city || '';
    }
  }

  function applySpotFilters() {
    renderSpotList();
    renderSearchPanel();
    refreshCityFilter();
  }

  function scrollToSpotList() {
    var section = document.getElementById('spotSection');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function updateHero(index) {
    var heroSpots = HERO_IDS.map(findSpot).filter(Boolean);
    if (heroSpots.length < 4) {
      heroSpots = SPOTS.slice(0, 4);
    }
    if (!heroSpots.length) {
      return;
    }
    var i = ((index % heroSpots.length) + heroSpots.length) % heroSpots.length;
    state.ui.slide = i;
    $all('.hero-slide').forEach(function (slide, n) {
      slide.classList.toggle('active', n === i);
    });
    $all('.hero-dot').forEach(function (dot, n) {
      dot.classList.toggle('active', n === i);
    });
    var copy = document.getElementById('heroCopy');
    if (copy) {
      copy.innerHTML = heroCopyHtml(heroSpots[i]);
      copy.classList.remove('swap');
      void copy.offsetWidth;
      copy.classList.add('swap');
    }
    var count = document.getElementById('heroCount');
    if (count) {
      count.textContent = pad2(i + 1) + ' / ' + pad2(heroSpots.length);
    }
    var carousel = document.getElementById('heroCarousel');
    if (carousel) {
      carousel.setAttribute('data-id', heroSpots[i].id);
    }
  }

  function startHeroTimer() {
    if (state.heroTimer) {
      clearInterval(state.heroTimer);
    }
    state.heroTimer = setInterval(function () {
      if (document.hidden) {
        return;
      }
      updateHero((state.ui.slide || 0) + 1);
    }, 5000);
  }

  function initDiscover(route) {
    state.ui.slide = 0;
    startHeroTimer();
    if (state.ui.city) {
      setTimeout(scrollToSpotList, 220);
    }
  }

  /* ------------------------------------------------------------------ *
   * 城市文化页
   * ------------------------------------------------------------------ */

  function heritageShort(heritage) {
    var text = String(heritage || '非遗');
    return text.slice(0, 2);
  }

  function cultureKeywords(cityMeta, culture) {
    var list = [];
    if (cityMeta && cityMeta.label) {
      list.push(cityMeta.label);
    }
    if (culture.title) {
      list.push(culture.title);
    }
    if (culture.performances && culture.performances.length && culture.performances[0].kind) {
      list.push(culture.performances[0].kind);
    }
    return unique(list).slice(0, 3);
  }

  function perfCard(item, city) {
    var image = IMG.culture(item.img);
    return '<article class="perf-card tappable" data-action="culture-sheet" data-type="perf" data-city="' + esc(city) + '" data-entry="' + esc(item.id) + '">' +
      '<div class="perf-media">' +
      mediaOrNothing(image, item.name) +
      '<div class="perf-shade"></div>' +
      '<span class="perf-badge">' + esc(item.heritage || '民间技艺') + '</span>' +
      '<h4 class="perf-name">' + esc(item.name) + '</h4>' +
      '</div>' +
      '<div class="perf-info">' +
      '<div class="perf-line">' + icon('pin') + '<span>' + esc(item.place || '河南 · ' + city) + '</span></div>' +
      '<div class="perf-line">' + icon('clock') + '<span>' + esc(item.when || '以现场公告为准') + '</span></div>' +
      '</div></article>';
  }

  function craftRow(item, index) {
    var pattern = '<div class="pattern-block"><span>' + esc(String(item.name || '艺').charAt(0)) + '</span></div>';
    var visual = item.img ? media(IMG.culture(item.img), item.name) : pattern;
    var tags = (item.tags || []).slice(0, 2).map(function (tag) {
      return '<span class="tag">' + esc(tag) + '</span>';
    }).join('');
    return '<article class="craft-row tappable" data-action="culture-sheet" data-type="craft" data-city="' + esc(state.ui.city || '') + '" data-entry="' + esc(item.id) + '">' +
      '<div class="craft-media">' + visual + '</div>' +
      '<div class="craft-body">' +
      '<div class="craft-top"><h4>' + esc(item.name) + '</h4><span class="heritage-tag">' + esc(heritageShort(item.heritage)) + '</span></div>' +
      '<p class="craft-intro">' + esc(item.intro) + '</p>' +
      '<div class="craft-meta">' + icon('pin') + '<span>' + esc(item.place || '河南') + '</span>' +
      (tags ? '<span style="display:flex;gap:4px;margin-left:4px">' + tags + '</span>' : '') + '</div>' +
      '</div></article>';
  }

  function festCard(festival) {
    var isLunar = String(festival.date || '').indexOf('农历') === 0;
    return '<article class="fest-card">' +
      '<div class="fest-month">' + esc(festival.month) + '<small>月</small></div>' +
      '<div class="fest-main">' +
      '<h4>' + esc(festival.name) + '</h4>' +
      '<p>' + esc(festival.intro) + '</p>' +
      '<div class="fest-date"><span class="fest-badge">' + (isLunar ? '农历' : '公历') + '</span><span>' + esc(festival.date) + '</span></div>' +
      '</div></article>';
  }

  function pageCity(route) {
    var city = route.city || '';
    var culture = findCulture(city);
    var cityMeta = findCity(city);
    if (!culture || !cityMeta) {
      return pageNotFound('这座城市的文化档案还在整理中。');
    }
    state.ui.city = city;
    var cityAccent = mixHex(currentAccent(), culture.tone, 0.44);
    var style = '--city-accent:' + cityAccent + ';' +
      '--city-soft:' + rgba(cityAccent, 0.12) + ';' +
      '--city-line:' + rgba(cityAccent, 0.35) + ';';
    var keywords = cultureKeywords(cityMeta, culture);
    var stats = '<div class="city-stats">' +
      '<div class="stat-pill"><b>' + culture.performances.length + '</b><span>项表演</span></div>' +
      '<div class="stat-pill"><b>' + culture.crafts.length + '</b><span>门手艺</span></div>' +
      '<div class="stat-pill"><b>' + culture.festivals.length + '</b><span>个节令</span></div>' +
      '</div>';
    var perfSection = '<section class="sec">' +
      secHead('民间特色表演', '看一场，才算真正到过这座城', '<span class="sec-more">' + culture.performances.length + ' 项</span>') +
      '<div class="rail">' + culture.performances.map(function (item) {
        return perfCard(item, city);
      }).join('') + '</div></section>';
    var craftSection = '<section class="sec">' +
      secHead('手上的手艺', '把一座城的火候与耐心带回家', '<span class="sec-more">' + culture.crafts.length + ' 门</span>') +
      culture.crafts.map(function (item, index) {
        return craftRow(item, index);
      }).join('') + '</section>';
    var festSection = '<section class="sec">' +
      secHead('赶一场节令', '在对的时间来，才遇得到对的热闹', '<span class="sec-more">' + culture.festivals.length + ' 个</span>') +
      '<div class="rail">' + culture.festivals.map(festCard).join('') + '</div></section>';
    var dialect = (culture.dialect || []).slice(0, 4).map(function (entry) {
      var parts = String(entry).split('|');
      return '<div class="dialect-item"><div class="dialect-word">' + esc(parts[0] || entry) + '</div>' +
        '<div class="dialect-def">' + esc(parts[1] || '') + '</div></div>';
    }).join('');
    var dialectSection = '<section class="sec">' +
      secHead('学两句当地话', '开口的瞬间，距离就近了一点') +
      '<div class="dialect-card"><div class="dialect-grid">' + dialect + '</div>' +
      '<div class="dialect-note">' + icon('spark') +
      '<span>在' + esc(city) + '，一句「中」就能打开话匣子；跟着当地人念，尾音往下压更地道。</span></div></div></section>';
    var tips = (culture.tips || []).slice(0, 3).map(function (tip, index) {
      return '<div class="tip-row"><span class="tip-num">' + pad2(index + 1) + '</span><p>' + esc(tip) + '</p></div>';
    }).join('');
    var tipSection = '<section class="sec">' +
      secHead('怎么体验更值', '三条当地人的时间与路线建议') +
      '<div class="tip-list">' + tips + '</div></section>';
    var related = (culture.spotIds || []).map(findSpot).filter(Boolean);
    var spotSection = '<section class="sec">' +
      secHead('把文化排进行程', '这些景点，是读懂' + city + '的入口', '<span class="sec-more">' + related.length + ' 处</span>') +
      '<div class="spot-list">' + related.map(function (spot) {
        return spotRow(spot, { compact: true });
      }).join('') + '</div>' +
      '<button class="btn btn-outline btn-block city-outline-btn" data-action="city-all-spots" data-city="' + esc(city) + '">' +
      '看 ' + esc(city) + ' 的全部景点' + icon('arrow') + '</button>' +
      '</section>';
    var html = '<div class="page city-page" style="' + style + '">' +
      '<div class="city-hero">' +
      media(IMG.culture(culture.heroImg), city) +
      '<div class="city-hero-shade"></div>' +
      '<button class="float-btn" data-action="back-discover" aria-label="返回发现">' + icon('back') + '</button>' +
      '<div class="city-hero-copy">' +
      '<span class="city-hero-label">河南城市文化 · ' + esc(cityMeta.label) + '</span>' +
      '<h1 class="city-name-big">' + esc(city) + '</h1>' +
      '<p class="city-hero-title">' + esc(culture.title) + ' · ' + esc(culture.essence) + '</p>' +
      '</div></div>' +
      stats +
      '<div class="city-intro-card">' +
      '<h2>' + icon('scroll') + '城市名片</h2>' +
      '<p class="city-intro">' + esc(culture.intro) + '</p>' +
      '<div class="city-keywords">' + keywords.map(function (word) {
        return '<span class="tag">' + esc(word) + '</span>';
      }).join('') + '</div>' +
      '</div>' +
      perfSection + craftSection + festSection + dialectSection + tipSection + spotSection +
      '<div class="list-note">城市文化内容来自 App 数据层 · 手工整理</div>' +
      '</div>';
    return { html: html, title: city + ' · 城市文化', tab: 'discover' };
  }

  /* ------------------------------------------------------------------ *
   * 中原味道页
   * ------------------------------------------------------------------ */

  function dishCard(dish) {
    return '<article class="dish-card tappable" data-action="taste-sheet" data-id="' + esc(dish.id) + '">' +
      media(IMG.food(dish.id), dish.name, 'dish-media') +
      '<div class="dish-body">' +
      '<h4>' + esc(dish.name) + '</h4>' +
      '<div class="dish-meta">' + esc(dish.city) + ' · ' + esc(dish.kind) + '</div>' +
      '<div class="dish-foot">' +
      '<span class="price">¥' + dish.price + '<small>/人</small></span>' +
      '<span class="spicy dish-spicy" title="辣度：' + spicyLabel(dish.spicy) + '">' + spicyDots(dish.spicy) + '</span>' +
      '</div></div></article>';
  }

  function specCard(item) {
    return '<article class="spec-card tappable" data-action="treasure-sheet" data-id="' + esc(item.id) + '">' +
      media(IMG.spec(item.id), item.name, 'spec-media') +
      '<div class="spec-body">' +
      '<h4>' + esc(item.name) + '</h4>' +
      '<div class="spec-meta">' + esc(item.city) + ' · ' + esc(item.kind) + '</div>' +
      '<div class="spec-price">' + esc(item.price) + '</div>' +
      '</div></article>';
  }

  function tasteFeatureHtml(dish, city) {
    var isAll = city === '全部';
    var cityMeta = findCity(city);
    var sub = isAll ? '从郑州烩面开始，一路吃到信阳鱼头' : (cityMeta ? cityMeta.food + ' · ' + cityMeta.label : '这一城值得慢慢吃');
    var cover = isAll ? IMG.food(dish.id) : IMG.city(city);
    var badge = isAll ? '河南味觉名片' : esc(cityMeta ? cityMeta.label : city) + ' · 这一城的味道';
    return '<section class="sec sec--first">' +
      secHead('这一城的味道', sub, '<span class="sec-more">' + (isAll ? '人气推荐' : '招牌一味') + '</span>') +
      '<div class="taste-feature tappable" data-action="taste-sheet" data-id="' + esc(dish.id) + '">' +
      media(cover, isAll ? dish.name : city) +
      '<div class="taste-feature-shade"></div>' +
      '<div class="taste-feature-copy">' +
      '<div class="taste-feature-top">' +
      '<span class="taste-feature-badge">' + badge + '</span>' +
      '<span class="taste-feature-badge">' + esc(dish.kind) + '</span>' +
      '</div>' +
      '<h3>' + esc(dish.name) + '</h3>' +
      '<p>' + esc(dish.desc) + '</p>' +
      '<div class="taste-feature-foot">' +
      '<span class="price">¥' + dish.price + '<small>/人</small></span>' +
      '<span class="spicy">' + spicyDots(dish.spicy) + '<span>' + spicyLabel(dish.spicy) + '</span></span>' +
      '</div></div></div></section>';
  }

  function tasteContentHtml() {
    var city = state.ui.tasteCity || '全部';
    var dishes = city === '全部' ? DISHES.slice() : DISHES.filter(function (dish) {
      return dish.city === city;
    });
    if (!dishes.length) {
      dishes = DISHES.slice();
    }
    var feature = dishes[0] || DISHES[0];
    var dishSection = '<section class="sec">' +
      secHead('菜品图鉴', city === '全部' ? '十道菜，十座城的性格' : '把这一口吃透，再决定下一站', '<span class="sec-more">' + dishes.length + ' 道</span>') +
      '<div class="dish-grid' + (dishes.length === 1 ? ' dish-grid--single' : '') + '">' +
      dishes.map(dishCard).join('') + '</div></section>';
    var specSection = '<section class="sec">' +
      secHead('带得走的中原', '十件值得塞进行李的河南特产', '<span class="sec-more">' + TREASURES.length + ' 件</span>') +
      '<div class="rail">' + TREASURES.map(specCard).join('') + '</div></section>';
    var tipSection = '<section class="sec">' +
      secHead('吃前小贴士', '把胃口和好奇心都带上') +
      '<div class="note-card">' +
      '<div class="note-row"><span class="note-ic">' + icon('bowl') + '</span>' +
      '<p>胡辣汤分逍遥镇与北舞渡两派：前者胡椒重、汤稠；后者偏酸辣。早上配油条或水煎包，七点后本地老店就开始排队。</p></div>' +
      '<div class="note-row"><span class="note-ic">' + icon('fire') + '</span>' +
      '<p>河南菜的辣多在汤和卤里，点菜时可以直接说「少辣」「免辣」。水席按套上菜，人少点小套就够。</p></div>' +
      '<div class="note-row"><span class="note-ic">' + icon('coin') + '</span>' +
      '<p>夜市通常在傍晚六点后出摊，鼓楼、十字街、曹魏古城都好逛；现金与扫码都备着，小摊有时只收一种。</p></div>' +
      '</div></section>';
    return tasteFeatureHtml(feature, city) + dishSection + specSection + tipSection;
  }

  function pageTaste(route) {
    var city = route.query && route.query.city && findCity(route.query.city) ? route.query.city : '全部';
    state.ui.tasteCity = city;
    var chips = '<div class="chips taste-cities" id="tasteChips">' +
      '<button class="chip' + (city === '全部' ? ' active' : '') + '" data-action="taste-city" data-city="全部">全部</button>' +
      CITIES.map(function (c) {
        return '<button class="chip' + (city === c.name ? ' active' : '') + '" data-action="taste-city" data-city="' + esc(c.name) + '">' + esc(c.name) + '</button>';
      }).join('') + '</div>';
    var html = '<div class="page taste-page">' +
      '<header class="taste-hero">' +
      '<button class="float-btn" data-action="back-discover" aria-label="返回发现">' + icon('back') + '</button>' +
      '<span class="eyebrow">TASTE OF HENAN</span>' +
      '<h1>中原味道</h1>' +
      '<p>一碗汤、一笼包、一碟卤味。河南的味道不精致，却实在得让人惦记。</p>' +
      '<div class="taste-hero-meta"><span>10 道菜</span><span>10 座城</span><span>10 件特产</span></div>' +
      '</header>' +
      chips +
      '<div id="tasteContent">' + tasteContentHtml() + '</div>' +
      '<div class="list-note">菜品价格为人均参考 · 内容来自 App 数据层</div>' +
      '</div>';
    return { html: html, title: '中原味道', tab: 'discover' };
  }

  function refreshTaste() {
    var chips = document.getElementById('tasteChips');
    if (chips) {
      $all('.chip', chips).forEach(function (chip) {
        chip.classList.toggle('active', chip.getAttribute('data-city') === state.ui.tasteCity);
      });
    }
    var content = document.getElementById('tasteContent');
    if (content) {
      content.innerHTML = tasteContentHtml();
    }
  }

  /* ------------------------------------------------------------------ *
   * 规划页（三步向导）
   * ------------------------------------------------------------------ */

  function applyRouteToPlanner(route) {
    var planner = freshPlanner();
    planner.cities = route.cities.slice();
    planner.spotIds = route.spotIds.slice();
    planner.days = clamp(route.days, 1, 7);
    planner.step = 3;
    planner.routeId = route.id;
    planner.routeTitle = route.title + ' · ' + route.days + ' 天';
    planner.routeSubtitle = route.subtitle;
    planner.appliedRoute = route.id;
    state.planner = planner;
  }

  function routeBannerHtml(planner) {
    if (!planner.routeTitle) {
      return '';
    }
    return '<div class="plan-route-banner" id="routeBanner">' +
      '<span class="route-ic">' + icon('route') + '</span>' +
      '<div><strong>已载入「' + esc(planner.routeTitle) + '」</strong><span>' + esc(planner.routeSubtitle) + '</span></div>' +
      '<button data-action="clear-route" aria-label="移除已载入路线">' + icon('close') + '</button>' +
      '</div>';
  }

  function wizardStepsHtml() {
    var step = state.planner.step;
    var labels = ['选城市', '选景点', '偏好'];
    var out = '';
    for (var i = 1; i <= 3; i++) {
      var cls = i === step ? 'active' : (i < step ? 'done' : '');
      out += '<div class="wstep ' + cls + '"><span class="wstep-num">' + i + '</span><span class="wstep-label">' + labels[i - 1] + '</span></div>';
      if (i < 3) {
        out += '<span class="wstep-line ' + (i < step ? 'done' : '') + '"></span>';
      }
    }
    return out;
  }

  function cityPickCard(city) {
    var selected = state.planner.cities.indexOf(city.name) >= 0;
    return '<div class="pick-card pick-card--city tappable' + (selected ? ' selected' : '') + '" ' +
      'data-action="plan-city" data-city="' + esc(city.name) + '" role="button" tabindex="0" aria-pressed="' + selected + '">' +
      media(IMG.city(city.name), city.name, 'pick-media') +
      '<div class="pick-body"><h4>' + esc(city.name) + '</h4><p>' + esc(city.label) + ' · ' + esc(city.food) + '</p></div>' +
      '<span class="pick-check">' + icon('check') + '</span>' +
      '</div>';
  }

  function spotsForPlanner() {
    var planner = state.planner;
    var list = SPOTS.filter(function (spot) {
      return planner.cities.length === 0 || planner.cities.indexOf(spot.city) >= 0;
    });
    list.sort(function (a, b) {
      var ra = cityRank(a.city);
      var rb = cityRank(b.city);
      if (ra !== rb) {
        return ra - rb;
      }
      return b.rating - a.rating;
    });
    return list;
  }

  function spotPickCard(spot) {
    var selected = state.planner.spotIds.indexOf(spot.id) >= 0;
    return '<div class="spot-pick tappable' + (selected ? ' selected' : '') + '" data-action="plan-spot" data-id="' + esc(spot.id) + '" ' +
      'role="button" tabindex="0" aria-pressed="' + selected + '">' +
      media(IMG.spot(spot.id), spot.name, 'spot-pick-media') +
      '<div class="spot-pick-main">' +
      '<h4>' + esc(spot.name) + '</h4>' +
      '<p>' + esc(spot.city) + ' · ' + esc(spot.category) + ' · ' + esc(spot.level) + ' · ' + durationLabel(spot.durationMin) + '</p>' +
      '<div class="spot-pick-tags">' + (spot.tags || []).slice(0, 2).map(function (tag) {
        return '<span class="tag">' + esc(tag) + '</span>';
      }).join('') + '</div></div>' +
      '<div class="spot-pick-side">' + priceMark(spot.price) + '<span class="check-dot">' + icon('check') + '</span></div>' +
      '</div>';
  }

  function prefCard(title, hint, content) {
    return '<div class="pref-card"><div class="pref-head"><h3>' + esc(title) + '</h3><span>' + esc(hint) + '</span></div>' + content + '</div>';
  }

  function segmented(items, current, action, extraClass) {
    return '<div class="segmented ' + (extraClass || '') + '">' + items.map(function (item) {
      var value = typeof item === 'string' ? item : item.value;
      var label = typeof item === 'string' ? item : item.label;
      return '<button class="seg' + (String(value) === String(current) ? ' active' : '') + '" ' +
        'data-action="' + action + '" data-value="' + esc(value) + '">' + esc(label) + '</button>';
    }).join('') + '</div>';
  }

  function estimatePlan() {
    var planner = state.planner;
    var spots = planner.spotIds.map(findSpot).filter(Boolean);
    var days = clamp(planner.days, 1, 7);
    var travelers = clamp(planner.travelers, 1, 6);
    var rate = RATE[planner.budget] || RATE['舒适'];
    var ticket = spots.reduce(function (sum, spot) {
      return sum + (Number(spot.price) || 0);
    }, 0);
    var hotel = days * rate.hotel;
    var meal = travelers * days * rate.meal;
    var transport = travelers * days * rate.local;
    var total = ticket + hotel + meal + transport;
    return {
      spots: spots,
      days: days,
      travelers: travelers,
      budget: {
        ticket: ticket,
        hotel: hotel,
        meal: meal,
        transport: transport,
        total: total,
        perPerson: Math.round(total / travelers),
        perPersonPerDay: Math.round(total / travelers / days)
      }
    };
  }

  function planSummaryHtml() {
    var est = estimatePlan();
    var budget = est.budget;
    var cityCount = unique(est.spots.map(function (spot) { return spot.city; })).length;
    return '<div class="plan-summary">' +
      '<div class="plan-summary-row"><span>已选景点</span><b>' + est.spots.length + ' 处 · ' + cityCount + ' 座城</b></div>' +
      '<div class="plan-summary-row"><span>门票合计</span><b>¥' + formatMoney(budget.ticket) + '</b></div>' +
      '<div class="plan-summary-row"><span>住宿 · 餐饮 · 交通</span><b>¥' + formatMoney(budget.hotel) + ' · ¥' + formatMoney(budget.meal) + ' · ¥' + formatMoney(budget.transport) + '</b></div>' +
      '<div class="plan-summary-row"><span>人均 / 人均每天</span><b>¥' + formatMoney(budget.perPerson) + ' / ¥' + formatMoney(budget.perPersonPerDay) + '</b></div>' +
      '<div class="plan-summary-row plan-summary-row--total"><span>预估总额</span><b>¥' + formatMoney(budget.total) + '</b></div>' +
      '</div>';
  }

  function wizardBodyHtml() {
    var planner = state.planner;
    if (planner.step === 1) {
      return '<p class="wizard-lead">先选一到多座城市。下一步只会在你选的城市里挑景点，已选 <b>' + planner.cities.length + '</b> 座。</p>' +
        '<div class="select-tools"><span class="select-count">共 ' + CITIES.length + ' 座城可选</span>' +
        '<span class="select-btns"><button data-action="plan-all-cities">全选</button><button data-action="plan-clear-cities">清空</button></span></div>' +
        '<div class="pick-grid">' + CITIES.map(cityPickCard).join('') + '</div>' +
        '<p class="list-note" style="margin-top:14px">选好城市后，点下方「下一步」继续</p>';
    }
    if (planner.step === 2) {
      var choices = spotsForPlanner();
      var chosen = choices.filter(function (spot) {
        return planner.spotIds.indexOf(spot.id) >= 0;
      });
      if (!planner.cities.length) {
        return '<div class="empty"><div class="empty-art">' + icon('map') + '</div>' +
          '<div class="empty-title">还没有选择城市</div><p class="empty-desc">先回到上一步选一座城市，才能挑选景点。</p>' +
          '<button class="btn btn-soft btn-sm" data-action="plan-back">回到第一步</button></div>';
      }
      return '<p class="wizard-lead">已按城市顺路排列。点一下即可加入或移除，已选 <b>' + chosen.length + '</b> 处景点。</p>' +
        '<div class="select-tools"><span class="select-count">当前城市下共 ' + choices.length + ' 处</span>' +
        '<span class="select-btns"><button data-action="plan-all">全选</button><button data-action="plan-clear">清空</button></span></div>' +
        '<div class="spot-pick-list">' + (choices.length ? choices.map(spotPickCard).join('') :
          '<div class="empty"><div class="empty-art">' + icon('search') + '</div><div class="empty-title">这些城市还没有收录景点</div><p class="empty-desc">换一座城市试试。</p></div>') + '</div>' +
        '<p class="list-note" style="margin-top:10px">门票与时长来自 App 数据层，生成时会按天累积</p>';
    }
    if (!planner.spotIds.length) {
      return '<div class="empty"><div class="empty-art">' + icon('mountain') + '</div>' +
        '<div class="empty-title">还没有选中景点</div><p class="empty-desc">回到上一步，为行程挑几处想去的地方。</p>' +
        '<button class="btn btn-soft btn-sm" data-action="plan-back">回到选景点</button></div>';
    }
    var est = estimatePlan();
    var cities = unique(est.spots.map(function (spot) { return spot.city; }));
    var dayItems = [];
    for (var d = 1; d <= 7; d++) {
      dayItems.push({ value: d, label: d + ' 天' });
    }
    var startTimes = ['07:00', '07:30', '08:00', '08:30', '09:00', '09:30', '10:00', '10:30'];
    return '<p class="wizard-lead">已选 <b>' + est.spots.length + '</b> 处景点、<b>' + cities.length + '</b> 座城市。最后定一下节奏与预算。</p>' +
      prefCard('玩几天', '1 - 7 天', segmented(dayItems, planner.days, 'plan-days', 'segmented--num')) +
      prefCard('什么节奏', '决定每天排几处景点', segmented(['轻松', '标准', '紧凑'], planner.pace, 'plan-pace')) +
      prefCard('预算档位', '住宿 / 餐饮 / 交通', segmented(['经济', '舒适', '深度'], planner.budget, 'plan-budget')) +
      '<div class="pref-card"><div class="pref-head"><h3>几个人同行</h3><span>1 - 6 人</span></div>' +
      '<div class="stepper"><button data-action="plan-travelers" data-delta="-1" aria-label="减少人数">' + icon('minus') + '</button>' +
      '<span class="stepper-value">' + planner.travelers + '<small>人</small></span>' +
      '<button data-action="plan-travelers" data-delta="1" aria-label="增加人数">' + icon('plus') + '</button></div></div>' +
      prefCard('几点出发', '每天从同一时间开始', segmented(startTimes, planner.start, 'plan-start', 'segmented--time')) +
      planSummaryHtml();
  }

  function wizardDockHtml() {
    var planner = state.planner;
    if (planner.step === 1) {
      return '<button class="btn btn-primary" data-action="plan-next"' + (planner.cities.length ? '' : ' disabled') + '>下一步 · 选景点' + icon('arrow') + '</button>';
    }
    if (planner.step === 2) {
      return '<button class="btn btn-outline btn--back" data-action="plan-back">' + icon('back') + '上一步</button>' +
        '<button class="btn btn-primary" data-action="plan-next"' + (planner.spotIds.length ? '' : ' disabled') + '>下一步 · 偏好' + icon('arrow') + '</button>';
    }
    return '<button class="btn btn-outline btn--back" data-action="plan-back">' + icon('back') + '上一步</button>' +
      '<button class="btn btn-primary" data-action="plan-generate"' + (planner.spotIds.length && planner.cities.length ? '' : ' disabled') + '>' +
      icon('spark') + '生成行程</button>';
  }

  function pagePlan(route) {
    if (route.query && route.query.route) {
      var routeData = findRoute(route.query.route);
      if (routeData && state.planner.appliedRoute !== routeData.id) {
        applyRouteToPlanner(routeData);
      }
    }
    state.planner.step = clamp(state.planner.step, 1, 3);
    var html = '<div class="page plan-page">' +
      '<div class="page-head">' +
      '<span class="eyebrow">PLAN YOUR TRIP</span>' +
      '<h1 class="page-title">规划行程</h1>' +
      '<p class="page-desc">选城市、挑景点、定偏好，三步生成一份可以保存的河南行程。</p>' +
      '</div>' +
      '<div id="wizardTop">' + routeBannerHtml(state.planner) +
      '<div class="wizard-steps" id="wizardSteps">' + wizardStepsHtml() + '</div></div>' +
      '<div id="wizardBody">' + wizardBodyHtml() + '</div>' +
      '<div class="wizard-dock" id="wizardDock">' + wizardDockHtml() + '</div>' +
      '</div>';
    return { html: html, title: '规划行程', tab: 'plan' };
  }

  function refreshPlan(scrollToTop) {
    var steps = document.getElementById('wizardSteps');
    if (steps) {
      steps.innerHTML = wizardStepsHtml();
    }
    var body = document.getElementById('wizardBody');
    if (body) {
      body.innerHTML = wizardBodyHtml();
    }
    var dock = document.getElementById('wizardDock');
    if (dock) {
      dock.innerHTML = wizardDockHtml();
    }
    var banner = document.getElementById('routeBanner');
    if (banner && !state.planner.routeTitle) {
      banner.parentNode.removeChild(banner);
    }
    if (scrollToTop) {
      var top = document.getElementById('wizardTop');
      if (top && top.scrollIntoView) {
        top.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  function togglePlannerCity(city) {
    var planner = state.planner;
    var index = planner.cities.indexOf(city);
    if (index >= 0) {
      planner.cities.splice(index, 1);
      planner.spotIds = planner.spotIds.filter(function (id) {
        var spot = findSpot(id);
        return spot && planner.cities.indexOf(spot.city) >= 0;
      });
    } else {
      planner.cities.push(city);
      planner.cities.sort(function (a, b) {
        return cityRank(a) - cityRank(b);
      });
    }
  }

  function togglePlannerSpot(id) {
    var planner = state.planner;
    var index = planner.spotIds.indexOf(id);
    if (index >= 0) {
      planner.spotIds.splice(index, 1);
    } else {
      planner.spotIds.push(id);
    }
  }

  function clearRouteBanner() {
    var planner = state.planner;
    planner.routeId = '';
    planner.routeTitle = '';
    planner.routeSubtitle = '';
    planner.appliedRoute = '';
    try {
      window.history.replaceState(null, '', '#/plan');
    } catch (err) {
      /* ignore */
    }
    var banner = document.getElementById('routeBanner');
    if (banner && banner.parentNode) {
      banner.parentNode.removeChild(banner);
    }
    showToast('已移除载入路线，选择仍然保留');
  }

  /* ------------------------------------------------------------------ *
   * 行程生成
   * ------------------------------------------------------------------ */

  function mealItem(kind, start, city) {
    var dish = findDishByCity(city);
    var isLunch = kind === 'lunch';
    var duration = isLunch ? 60 : 90;
    var name = dish ? dish.name : '河南味道';
    var meta = isLunch
      ? city + ' · ' + (dish ? dish.kind : '本地菜') + ' · 人均 ¥' + (dish ? dish.price : '—')
      : '推荐：' + name + (dish && dish.where ? ' · ' + dish.where : '');
    return {
      kind: kind,
      title: isLunch ? '午餐 · ' + name : '晚餐 · ' + city + '夜市',
      meta: meta,
      start: formatClock(start),
      end: formatClock(start + duration),
      price: 0,
      spotId: ''
    };
  }

  function freeItem(title, meta, start, end) {
    return {
      kind: 'free',
      title: title,
      meta: meta,
      start: formatClock(start),
      end: formatClock(end),
      price: 0,
      spotId: ''
    };
  }

  function spotSegment(spot, start, minutes, charge, suffix) {
    var tag = (spot.tags && spot.tags[0]) || spot.category;
    var priceText = charge > 0 ? '门票 ¥' + charge : (spot.price === 0 ? '免费' : '门票已含');
    return {
      kind: 'spot',
      title: spot.name + (suffix || ''),
      meta: spot.level + ' · ' + tag + ' · ' + priceText,
      start: formatClock(start),
      end: formatClock(start + minutes),
      price: charge,
      spotId: spot.id
    };
  }

  function simulateSpot(startClock, lunchDone, spot, city) {
    var items = [];
    var clock = startClock;
    var lunch = lunchDone;
    var stay = Math.max(30, Math.round(Number(spot.durationMin) || 120));
    if (!lunch && clock >= 11 * 60 + 30) {
      items.push(mealItem('lunch', clock, city));
      clock += 60;
      lunch = true;
    }
    var noon = 12 * 60;
    if (!lunch && clock < noon && clock + stay > noon + 60 && stay >= 180) {
      var morning = noon - clock;
      var afternoon = stay - morning;
      if (morning >= 60 && afternoon >= 60) {
        items.push(spotSegment(spot, clock, morning, spot.price, ' · 上午'));
        clock = noon;
        items.push(mealItem('lunch', clock, city));
        clock += 60;
        lunch = true;
        items.push(spotSegment(spot, clock, afternoon, 0, ' · 下午'));
        clock += afternoon;
        return { items: items, end: clock, lunchDone: lunch };
      }
    }
    items.push(spotSegment(spot, clock, stay, spot.price, ''));
    clock += stay;
    if (!lunch && clock >= 11 * 60 + 30) {
      items.push(mealItem('lunch', clock, city));
      clock += 60;
      lunch = true;
    }
    return { items: items, end: clock, lunchDone: lunch };
  }

  function themeWord(spots) {
    var counts = {};
    spots.forEach(function (spot) {
      counts[spot.category] = (counts[spot.category] || 0) + 1;
    });
    var best = '';
    var bestValue = 0;
    Object.keys(counts).forEach(function (key) {
      if (counts[key] > bestValue) {
        bestValue = counts[key];
        best = key;
      }
    });
    if (best === '山水') { return '山水行'; }
    if (best === '古迹' || best === '博物馆') { return '人文行'; }
    if (best === '乐园') { return '亲子行'; }
    if (best === '古城') { return '古城行'; }
    return '中原行';
  }

  function dayTitleFor(city, index, total) {
    if (index === 1) {
      return '初见 ' + city;
    }
    if (index === total && total > 1) {
      return city + ' · 慢慢告别';
    }
    return city + ' · 深度漫游';
  }

  function generateItinerary() {
    var planner = state.planner;
    var chosen = planner.spotIds.map(findSpot).filter(Boolean);
    if (!chosen.length || !planner.cities.length) {
      return null;
    }
    chosen.sort(function (a, b) {
      var ra = cityRank(a.city);
      var rb = cityRank(b.city);
      if (ra !== rb) {
        return ra - rb;
      }
      return b.rating - a.rating;
    });
    var dayCount = clamp(planner.days, 1, 7);
    var travelers = clamp(planner.travelers, 1, 6);
    var startMin = minutesOf(planner.start) || 510;
    var rate = RATE[planner.budget] || RATE['舒适'];
    var queue = chosen.slice();
    var included = [];
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var startAt = today.getTime();
    var planDays = [];

    for (var d = 1; d <= dayCount; d++) {
      var remainingDays = dayCount - d + 1;
      var quota = queue.length ? Math.max(1, Math.ceil(queue.length / remainingDays)) : 0;
      var daySpots = [];
      var items = [];
      var clock = startMin;
      var lunchDone = false;
      var fallbackCity = queue.length ? queue[0].city : (planner.cities[0] || '郑州');
      var dayCity = fallbackCity;

      while (daySpots.length < quota && queue.length) {
        var spot = queue[0];
        var begin = clock + (daySpots.length ? 30 : 0);
        var sim = simulateSpot(begin, lunchDone, spot, dayCity);
        if (sim.end > 19 * 60 + 30) {
          break;
        }
        if (daySpots.length) {
          items.push({
            kind: 'move',
            title: '前往 ' + spot.name,
            meta: '市内交通约 30 分钟',
            start: formatClock(clock),
            end: formatClock(clock + 30),
            price: 0,
            spotId: ''
          });
        }
        for (var si = 0; si < sim.items.length; si++) {
          items.push(sim.items[si]);
        }
        clock = sim.end;
        lunchDone = sim.lunchDone;
        daySpots.push(spot);
        queue.shift();
        included.push(spot);
        if (daySpots.length === 1) {
          dayCity = spot.city;
        }
      }

      if (!daySpots.length) {
        dayCity = fallbackCity;
      }
      var cityList = daySpots.length ? unique(daySpots.map(function (s) { return s.city; })) : [dayCity];
      var mealCity = daySpots.length ? daySpots[0].city : dayCity;

      if (!lunchDone) {
        if (clock < 12 * 60) {
          items.push(freeItem('自由活动 · ' + mealCity + ' 老街', '睡到自然醒，逛逛早市与老街', clock, 12 * 60));
          clock = 12 * 60;
        }
        items.push(mealItem('lunch', clock, mealCity));
        clock += 60;
        lunchDone = true;
      }
      if (clock < 18 * 60) {
        items.push(freeItem(
          daySpots.length ? mealCity + ' · 自由活动' : '城市漫游 · ' + mealCity,
          '把下午留给偶遇、茶馆与街角的小店',
          clock,
          18 * 60
        ));
        clock = 18 * 60;
      }
      items.push(mealItem('dinner', clock, mealCity));
      clock += 90;

      var firstStart = items.length ? items[0].start : formatClock(startMin);
      var lastEnd = items.length ? items[items.length - 1].end : formatClock(startMin);
      var minutes = Math.max(0, minutesOf(lastEnd) - minutesOf(firstStart));
      var dayTicket = daySpots.reduce(function (sum, s) { return sum + (Number(s.price) || 0); }, 0);
      var dayCost = dayTicket + rate.hotel + rate.meal * travelers + rate.local * travelers;
      planDays.push({
        index: d,
        city: cityList.join(' · '),
        title: dayTitleFor(dayCity, d, dayCount),
        items: items,
        start: firstStart,
        end: lastEnd,
        minutes: minutes,
        cost: dayCost,
        date: startAt + (d - 1) * 86400000
      });
    }

    var ticket = included.reduce(function (sum, spot) { return sum + (Number(spot.price) || 0); }, 0);
    var hotel = dayCount * rate.hotel;
    var meal = travelers * dayCount * rate.meal;
    var transport = travelers * dayCount * rate.local;
    var total = ticket + hotel + meal + transport;
    var usedCities = unique(included.map(function (spot) { return spot.city; }));
    if (!usedCities.length) {
      usedCities = planner.cities.slice();
    }
    var note;
    if (queue.length) {
      note = '天数有限，还有 ' + queue.length + ' 处景点没排进日程（' + queue.map(function (spot) {
        return spot.name;
      }).join('、') + '）。可以回到上一步增加天数或减少景点。';
    } else {
      note = '已按城市顺路原则排好，午餐、晚餐与景点间的交通时间都已预留。';
    }
    return {
      id: 'T' + Date.now().toString(36).toUpperCase() + Math.floor(Math.random() * 900 + 100),
      title: usedCities.join(' · ') + ' ' + dayCount + ' 日' + themeWord(included),
      subtitle: planner.pace + '节奏 · ' + planner.budget + '预算 · ' + travelers + ' 人同行',
      cities: usedCities,
      days: planDays,
      budget: {
        ticket: ticket,
        hotel: hotel,
        meal: meal,
        transport: transport,
        total: total,
        perPerson: Math.round(total / travelers),
        perPersonPerDay: Math.round(total / travelers / dayCount)
      },
      request: {
        cities: planner.cities.slice(),
        spotIds: planner.spotIds.slice(),
        days: dayCount,
        pace: planner.pace,
        budget: planner.budget,
        travelers: travelers,
        startHour: startMin / 60
      },
      createdAt: Date.now(),
      startAt: startAt,
      note: note
    };
  }

  function generateAndOpen() {
    var planner = state.planner;
    if (!planner.cities.length || !planner.spotIds.length) {
      showToast('先选择城市与景点，再生成行程');
      return;
    }
    var trip = generateItinerary();
    if (!trip) {
      showToast('生成失败，请重新选择景点');
      return;
    }
    state.currentPlan = trip;
    showToast('行程已生成 · 记得保存');
    navigate('#/trip/' + encodeURIComponent(trip.id));
  }

  /* ------------------------------------------------------------------ *
   * 行程列表
   * ------------------------------------------------------------------ */

  function tripCard(trip) {
    var firstCity = trip.cities && trip.cities[0] ? trip.cities[0] : '';
    var firstSpotId = '';
    (trip.days || []).some(function (day) {
      return (day.items || []).some(function (item) {
        if (item.kind === 'spot' && item.spotId) {
          firstSpotId = item.spotId;
          return true;
        }
        return false;
      });
    });
    var image = firstCity ? IMG.city(firstCity) : (firstSpotId ? IMG.spot(firstSpotId) : IMG.spot('yuntaishan'));
    var totalMinutes = (trip.days || []).reduce(function (sum, day) { return sum + (day.minutes || 0); }, 0);
    var travelers = trip.request && trip.request.travelers ? trip.request.travelers : 1;
    return '<article class="trip-card tappable" data-action="go-trip" data-id="' + esc(trip.id) + '">' +
      media(image, firstCity || '河南行程', 'trip-thumb') +
      '<div class="trip-main">' +
      '<div class="trip-top"><h3>' + esc(trip.title) + '</h3><span class="trip-days">' + trip.days.length + ' 天</span></div>' +
      '<p class="trip-sub">' + esc(trip.subtitle) + '</p>' +
      '<div class="trip-meta">' +
      '<span>' + icon('calendar') + dateRangeLabel(trip.startAt, trip.days.length) + '</span>' +
      '<span>' + icon('users') + travelers + ' 人</span>' +
      '</div>' +
      '<div class="trip-foot"><span class="price">¥' + formatMoney(trip.budget.total) + '</span>' +
      '<span class="dur">' + icon('clock') + dayHoursLabel(totalMinutes) + '</span>' + icon('arrow') + '</div>' +
      '</div></article>';
  }

  function emptyTripsHtml() {
    return '<div class="empty" style="margin-top:20px">' +
      '<div class="empty-art">' + icon('route') + '</div>' +
      '<div class="empty-title">还没有保存的行程</div>' +
      '<p class="empty-desc">去规划页选几座城、几处风景，把中原排进你的日历里。</p>' +
      '<button class="btn btn-primary btn-sm" data-action="go-plan">' + icon('spark') + '去规划</button>' +
      '</div>';
  }

  function pageTrips() {
    var trips = state.trips.slice().sort(function (a, b) {
      return (b.createdAt || 0) - (a.createdAt || 0);
    });
    var html = '<div class="page trips-page">' +
      '<div class="page-head">' +
      '<div class="head-row"><div><span class="eyebrow">MY JOURNEYS</span>' +
      '<h1 class="page-title">我的行程</h1></div>' +
      '<span class="mini-pill">' + icon('route') + trips.length + ' 条</span></div>' +
      '<p class="page-desc">保存过的行程都在这里。点开看每日时间轴、预算与城市分布。</p>' +
      '</div>' +
      (trips.length ? trips.map(tripCard).join('') +
        '<button class="btn btn-soft btn-block" style="width:calc(100% - 40px);margin:16px 20px 0" data-action="go-plan">' +
        icon('plus') + '再规划一条</button>' : emptyTripsHtml()) +
      '</div>';
    return { html: html, title: '我的行程', tab: 'trips' };
  }

  function findTripById(id) {
    for (var i = 0; i < state.trips.length; i++) {
      if (state.trips[i].id === id) {
        return state.trips[i];
      }
    }
    if (state.currentPlan && state.currentPlan.id === id) {
      return state.currentPlan;
    }
    return null;
  }

  function isTripSaved(id) {
    return state.trips.some(function (trip) {
      return trip.id === id;
    });
  }

  function chartColors() {
    var theme = THEMES[state.theme] || THEMES[0];
    return [
      theme.accent,
      mixHex(theme.accent, '#FFFFFF', 0.6),
      mixHex(theme.accent, '#000000', 0.34),
      theme.accentAlt
    ];
  }

  function donutSvg(pairs, total, centerLabel, centerValue, centerSub) {
    var radius = 54;
    var circumference = 2 * Math.PI * radius;
    var offset = 0;
    var segments = '';
    pairs.forEach(function (pair) {
      var fraction = total > 0 ? pair.value / total : 0;
      if (fraction <= 0) {
        return;
      }
      var length = Math.max(0, fraction * circumference - 2.4);
      segments += '<circle class="donut-seg" cx="80" cy="80" r="' + radius + '" stroke="' + pair.color + '" ' +
        'stroke-dasharray="' + length.toFixed(2) + ' ' + (circumference - length).toFixed(2) + '" ' +
        'stroke-dashoffset="' + (-offset).toFixed(2) + '"></circle>';
      offset += fraction * circumference;
    });
    return '<div class="donut"><svg viewBox="0 0 160 160" aria-hidden="true">' +
      '<circle class="donut-track" cx="80" cy="80" r="' + radius + '"></circle>' + segments + '</svg>' +
      '<div class="donut-center"><span>' + esc(centerLabel) + '</span><b>' + esc(centerValue) + '</b><small>' + esc(centerSub) + '</small></div></div>';
  }

  function timelineIcon(item) {
    if (item.kind === 'lunch' || item.kind === 'dinner') {
      return 'bowl';
    }
    if (item.kind === 'move') {
      return 'car';
    }
    if (item.kind === 'free') {
      return 'leaf';
    }
    var spot = item.spotId ? findSpot(item.spotId) : null;
    if (!spot) {
      return 'mountain';
    }
    if (spot.category === '山水') { return 'mountain'; }
    if (spot.category === '古迹') { return 'scroll'; }
    if (spot.category === '博物馆') { return 'layers'; }
    if (spot.category === '古城') { return 'home'; }
    if (spot.category === '乐园') { return 'spark'; }
    return 'flag';
  }

  function timelineItem(item) {
    var dotClass = '';
    if (item.kind === 'lunch' || item.kind === 'dinner') {
      dotClass = ' tl-dot--meal';
    } else if (item.kind === 'move') {
      dotClass = ' tl-dot--move';
    } else if (item.kind === 'free') {
      dotClass = ' tl-dot--free';
    }
    var price = '';
    if (item.kind === 'spot') {
      price = item.price > 0
        ? '<span class="tl-price">¥' + item.price + '</span>'
        : '<span class="tl-price" style="color:var(--faint);font-weight:600">' + (findSpot(item.spotId) && findSpot(item.spotId).price === 0 ? '免费' : '门票已含') + '</span>';
    } else if (item.kind === 'lunch' || item.kind === 'dinner') {
      price = '<span class="tl-price" style="color:var(--faint);font-weight:600">预算内</span>';
    }
    return '<div class="tl-item">' +
      '<div class="tl-time">' + esc(item.start) + '</div>' +
      '<div class="tl-rail"><span class="tl-dot' + dotClass + '">' + icon(timelineIcon(item)) + '</span></div>' +
      '<div class="tl-body"><div class="tl-top"><h4>' + esc(item.title) + '</h4>' +
      '<span class="tl-dur">' + durationLabel(itemMinutes(item)) + '</span></div>' +
      (item.meta ? '<p class="tl-meta">' + esc(item.meta) + '</p>' : '') + price + '</div></div>';
  }

  function percentList(values, total) {
    if (!total || total <= 0) {
      return values.map(function () { return 0; });
    }
    var raw = values.map(function (value) {
      return (value / total) * 100;
    });
    var rounded = raw.map(function (value) {
      return Math.floor(value);
    });
    var used = rounded.reduce(function (sum, value) { return sum + value; }, 0);
    var remain = 100 - used;
    var order = raw.map(function (value, index) {
      return { index: index, fraction: value - Math.floor(value) };
    }).sort(function (a, b) {
      return b.fraction - a.fraction;
    });
    for (var i = 0; i < remain; i++) {
      rounded[order[i % order.length].index] += 1;
    }
    return rounded;
  }

  function budgetLegendHtml(pairs, total) {
    var percentages = percentList(pairs.map(function (pair) { return pair.value; }), total);
    return pairs.map(function (pair, index) {
      var pct = percentages[index] || 0;
      return '<div class="legend-row">' +
        '<i class="legend-dot-color" style="background:' + pair.color + '"></i>' +
        '<span>' + pair.label + '</span><b>¥' + formatMoney(pair.value) + '</b><em>' + pct + '%</em></div>';
    }).join('');
  }

  function tripActionsHtml(trip, saved) {
    return '<div class="trip-actions">' +
      '<button class="btn btn-outline" data-action="back-trips">' + icon('route') + '返回行程</button>' +
      (saved
        ? '<button class="btn btn-soft" data-action="delete-trip" data-id="' + esc(trip.id) + '">' + icon('trash') + '删除</button>'
        : '<button class="btn btn-primary" id="saveTripBtn" data-action="save-trip">' + icon('heart') + '保存行程</button>') +
      '</div>';
  }

  function pageTrip(route) {
    var trip = findTripById(route.id);
    if (!trip) {
      return {
        html: '<div class="page"><div class="page-head page-head--sub">' +
          '<div class="head-row"><button class="back-btn" data-action="back-trips" aria-label="返回行程">' + icon('back') + '</button>' +
          '<span class="mini-pill">未找到</span></div>' +
          '<span class="eyebrow" style="margin-top:16px">TRIP PLAN</span>' +
          '<h1 class="page-title" style="font-size:26px">行程不见了</h1>' +
          '<p class="page-desc">这条临时行程可能已经过期，去「行程」页看看保存过的版本。</p></div>' +
          '<div class="empty"><div class="empty-art">' + icon('route') + '</div>' +
          '<div class="empty-title">没有找到这条行程</div><p class="empty-desc">回行程列表，或重新规划一条。</p>' +
          '<button class="btn btn-primary btn-sm" data-action="go-plan">去规划</button></div></div>',
        title: '行程详情',
        tab: 'trips'
      };
    }
    var saved = isTripSaved(trip.id);
    var travelers = trip.request && trip.request.travelers ? trip.request.travelers : 1;
    var totalMinutes = (trip.days || []).reduce(function (sum, day) { return sum + (Number(day.minutes) || 0); }, 0);
    var colors = chartColors();
    var pairs = [
      { label: '门票', value: trip.budget.ticket || 0, color: colors[0] },
      { label: '住宿', value: trip.budget.hotel || 0, color: colors[1] },
      { label: '餐饮', value: trip.budget.meal || 0, color: colors[2] },
      { label: '交通', value: trip.budget.transport || 0, color: colors[3] }
    ];
    var total = trip.budget.total || 0;
    var dayHtml = (trip.days || []).map(function (day) {
      return '<section class="day-block">' +
        '<div class="day-head"><h3>第 ' + day.index + ' 天</h3><span>' + formatDateCN(day.date) + ' ' + weekdayCN(day.date) + '</span></div>' +
        '<div class="day-sub"><span>' + esc(day.city) + '</span><i></i><span>' + esc(day.start) + ' - ' + esc(day.end) + '</span>' +
        '<i></i><span>' + dayHoursLabel(day.minutes) + '</span><i></i><span>¥' + formatMoney(day.cost) + '</span></div>' +
        '<div class="timeline">' + (day.items || []).map(timelineItem).join('') + '</div></section>';
    }).join('');
    var html = '<div class="page trip-page">' +
      '<div class="page-head page-head--sub">' +
      '<div class="head-row"><button class="back-btn" data-action="back-trips" aria-label="返回行程">' + icon('back') + '</button>' +
      '<span class="mini-pill" id="tripSavedBadge">' + (saved ? '已保存' : '未保存') + '</span></div>' +
      '<span class="eyebrow" style="margin-top:16px">TRIP PLAN</span>' +
      '<h1 class="page-title" style="font-size:26px">行程详情</h1>' +
      '</div>' +
      '<div class="trip-hero">' +
      '<div class="trip-kicker">' + esc((trip.cities || []).join(' · ')) + '</div>' +
      '<h1>' + esc(trip.title) + '</h1>' +
      '<p class="trip-hero-sub">' + esc(trip.subtitle) + '</p>' +
      '<div class="trip-hero-chips">' +
      '<span>' + icon('calendar') + dateRangeLabel(trip.startAt, trip.days.length) + '</span>' +
      '<span>' + icon('clock') + dayHoursLabel(totalMinutes) + '</span>' +
      '<span>' + icon('users') + travelers + ' 人</span>' +
      '<span>' + icon('route') + trip.days.length + ' 天</span>' +
      '</div>' +
      '<div class="trip-hero-total"><div><span>预估总花费</span><b>¥' + formatMoney(total) + '<small>元</small></b></div>' +
      '<div class="trip-per">人均 ¥' + formatMoney(trip.budget.perPerson) + '<br>人均每天 ¥' + formatMoney(trip.budget.perPersonPerDay) + '</div></div>' +
      '</div>' +
      (trip.note ? '<div class="trip-note">' + esc(trip.note) + '</div>' : '') +
      dayHtml +
      '<section class="budget-card">' +
      '<div class="block-head"><h3>预算拆解</h3><span>按' + esc(trip.request ? trip.request.budget : '舒适') + '档估算</span></div>' +
      '<div class="donut-row">' +
      donutSvg(pairs, total, '总预算', '¥' + formatMoney(total), trip.days.length + ' 天 · ' + travelers + ' 人') +
      '<div class="legend">' + budgetLegendHtml(pairs, total) + '</div>' +
      '</div>' +
      '<div class="stat-mini-grid">' +
      '<div class="stat-mini"><b>¥' + formatMoney(trip.budget.perPerson) + '</b><span>人均花费</span></div>' +
      '<div class="stat-mini"><b>¥' + formatMoney(trip.budget.perPersonPerDay) + '</b><span>人均每天</span></div>' +
      '<div class="stat-mini"><b>¥' + formatMoney(Math.round(total / Math.max(1, trip.days.length))) + '</b><span>日均花费</span></div>' +
      '</div></section>' +
      tripActionsHtml(trip, saved) +
      '<p class="list-note" style="margin-top:14px">行程价格为估算，门票与营业时间以景区当日公告为准</p>' +
      '</div>';
    return { html: html, title: '行程详情', tab: 'trips' };
  }

  /* ------------------------------------------------------------------ *
   * 我的
   * ------------------------------------------------------------------ */

  function meSkyline() {
    return '<svg class="me-skyline" viewBox="0 0 390 108" preserveAspectRatio="none" aria-hidden="true">' +
      '<path fill="currentColor" d="M0 96h390v12H0z"/>' +
      '<path fill="currentColor" opacity=".9" d="M22 96V74h16v22M44 96V62h10v34M60 96V80h24v16M92 96V70h14v26M112 96V84h18v12"/>' +
      '<path fill="currentColor" opacity=".75" d="M144 96V48h7V39h4V24h11v15h4v9h7v48z"/>' +
      '<path fill="currentColor" opacity=".6" d="M156 24l-4-7h13l-4 7z"/>' +
      '<path fill="currentColor" opacity=".9" d="M188 96V66h18v30M212 96V56h8v40M226 96V78h26v18"/>' +
      '<path fill="currentColor" opacity=".75" d="M264 96V44h6V34h4V18h13v16h4v10h6v52z"/>' +
      '<path fill="currentColor" opacity=".6" d="M277 18l-4-6h12l-4 6z"/>' +
      '<path fill="currentColor" opacity=".9" d="M306 96V70h20v26M332 96V60h12v36M350 96V82h22v14"/>' +
      '</svg>';
  }

  function menuRow(iconName, title, sub, action, count) {
    return '<div class="menu-row tappable" data-action="' + action + '" role="button" tabindex="0">' +
      '<span class="menu-ic">' + icon(iconName) + '</span>' +
      '<div class="menu-main"><strong>' + esc(title) + '</strong><span>' + esc(sub) + '</span></div>' +
      (count == null ? '' : '<span class="menu-count">' + count + '</span>') +
      '<span class="menu-arrow">' + icon('arrow') + '</span>' +
      '</div>';
  }

  function themeCardHtml(theme, index) {
    var active = index === state.theme;
    return '<div class="theme-card' + (active ? ' active' : '') + '" data-action="theme" data-index="' + index + '" ' +
      'role="button" tabindex="0" aria-pressed="' + active + '">' +
      '<span class="theme-swatch" style="background:linear-gradient(135deg,' + theme.gradA + ',' + theme.gradB + ' 55%,' + theme.gradC + ')"></span>' +
      '<div class="theme-main"><strong>' + esc(theme.name) + '</strong><span>' + esc(theme.mood) + '</span></div>' +
      '<span class="theme-check">' + icon('check') + '</span>' +
      '</div>';
  }

  function pageMe() {
    var trips = state.trips;
    var totalSpent = trips.reduce(function (sum, trip) { return sum + (trip.budget.total || 0); }, 0);
    var totalDays = trips.reduce(function (sum, trip) { return sum + (trip.days ? trip.days.length : 0); }, 0);
    var perPersonSum = trips.reduce(function (sum, trip) { return sum + (trip.budget.perPerson || 0); }, 0);
    var perPersonPerDay = totalDays ? Math.round(perPersonSum / totalDays) : 0;
    var visited = [];
    trips.forEach(function (trip) {
      (trip.cities || []).forEach(function (city) {
        if (visited.indexOf(city) < 0) {
          visited.push(city);
        }
      });
    });
    var html = '<div class="page me-page">' +
      '<header class="me-hero">' + meSkyline() +
      '<div class="me-profile">' +
      '<div class="me-avatar">行</div>' +
      '<div><div class="me-hello">中原行者</div><h1>行者</h1><p>把中原走成自己的地图</p></div>' +
      '</div></header>' +
      '<div class="bill-card">' +
      '<div class="bill-stat"><b>¥' + formatMoney(totalSpent) + '</b><span>累计花费</span></div>' +
      '<div class="bill-stat"><b>' + trips.length + '</b><span>行程条数</span></div>' +
      '<div class="bill-stat"><b>¥' + formatMoney(perPersonPerDay) + '</b><span>人均每天</span></div>' +
      '</div>' +
      '<div class="menu-card">' +
      menuRow('heart', '收藏景点', '把想去的地方先收好', 'go-favorites', state.favorites.length) +
      menuRow('bowl', '中原味道', '十道菜、十件特产的河南味觉', 'go-taste') +
      menuRow('chart', '消费统计', '累计账单、花费排行与城市分布', 'go-stats') +
      '</div>' +
      '<section class="sec">' +
      secHead('中原五色', '选一套属于你的河南，点一下全站换色', '<span class="sec-more" id="themeCurrentName">' + (THEMES[state.theme] ? THEMES[state.theme].name : '') + '</span>') +
      '<div class="theme-grid">' + THEMES.map(themeCardHtml).join('') + '</div>' +
      '</section>' +
      '<div class="about-card">' +
      '<h3>关于豫行</h3>' +
      '<p>「豫行 · 河南旅行指南」是一款 HarmonyOS App。这里是它的手机浏览器预览站：数据与插画都来自 App 本地数据层，不联网、不加载第三方资源。</p>' +
      '<div class="about-tags"><span>21 处景点</span><span>10 座城</span><span>3 条路线</span><span>10 道菜</span><span>10 件特产</span></div>' +
      '<div class="about-ver"><span>H5 预览版 · v1.0</span><span>已走过 ' + visited.length + ' 座城</span></div>' +
      '</div>' +
      '<div class="me-foot">豫 行 · 中 原 五 色</div>' +
      '</div>';
    return { html: html, title: '我的', tab: 'me' };
  }

  /* ------------------------------------------------------------------ *
   * 消费统计
   * ------------------------------------------------------------------ */

  function pageStats() {
    var trips = state.trips;
    if (!trips.length) {
      return {
        html: '<div class="page stats-page">' +
          '<div class="page-head page-head--sub">' +
          '<div class="head-row"><button class="back-btn" data-action="back-me" aria-label="返回我的">' + icon('back') + '</button>' +
          '<span class="mini-pill">消费统计</span></div>' +
          '<span class="eyebrow" style="margin-top:16px">SPENDING</span>' +
          '<h1 class="page-title">消费统计</h1>' +
          '<p class="page-desc">保存行程后，这里会汇总门票、住宿、餐饮与交通花费。</p></div>' +
          '<div class="empty"><div class="empty-art">' + icon('chart') + '</div>' +
          '<div class="empty-title">还没有可以统计的行程</div>' +
          '<p class="empty-desc">先去规划一条行程并保存，消费统计会自动生成。</p>' +
          '<button class="btn btn-primary btn-sm" data-action="go-plan">' + icon('spark') + '去规划</button></div></div>',
        title: '消费统计',
        tab: 'me'
      };
    }
    var total = 0;
    var ticket = 0;
    var hotel = 0;
    var meal = 0;
    var transport = 0;
    var totalDays = 0;
    var perPersonSum = 0;
    var totalMinutes = 0;
    var cityCounts = {};
    trips.forEach(function (trip) {
      total += trip.budget.total || 0;
      ticket += trip.budget.ticket || 0;
      hotel += trip.budget.hotel || 0;
      meal += trip.budget.meal || 0;
      transport += trip.budget.transport || 0;
      totalDays += trip.days ? trip.days.length : 0;
      perPersonSum += trip.budget.perPerson || 0;
      (trip.days || []).forEach(function (day) {
        totalMinutes += day.minutes || 0;
      });
      (trip.cities || []).forEach(function (city) {
        cityCounts[city] = (cityCounts[city] || 0) + 1;
      });
    });
    var perPersonPerDay = totalDays ? Math.round(perPersonSum / totalDays) : 0;
    var avgTrip = Math.round(total / trips.length);
    var colors = chartColors();
    var pairs = [
      { label: '门票', value: ticket, color: colors[0] },
      { label: '住宿', value: hotel, color: colors[1] },
      { label: '餐饮', value: meal, color: colors[2] },
      { label: '交通', value: transport, color: colors[3] }
    ];
    var ranked = trips.slice().sort(function (a, b) {
      return (b.budget.total || 0) - (a.budget.total || 0);
    });
    var ranking = ranked.map(function (trip) {
      var value = trip.budget.total || 0;
      var width = ranked[0] && ranked[0].budget.total ? Math.max(5, Math.round((value / ranked[0].budget.total) * 100)) : 0;
      return '<div class="rank-row"><div class="rank-top"><span class="rank-name">' + esc(trip.title) + '</span>' +
        '<span class="rank-amount">¥' + formatMoney(value) + '</span></div>' +
        '<div class="rank-track"><div class="rank-fill" style="width:' + width + '%"></div></div></div>';
    }).join('');
    var cityList = Object.keys(cityCounts).map(function (name) {
      return { name: name, count: cityCounts[name] };
    }).sort(function (a, b) {
      return b.count - a.count || cityRank(a.name) - cityRank(b.name);
    });
    var cheapest = ranked[ranked.length - 1];
    var priciest = ranked[0];
    var html = '<div class="page stats-page">' +
      '<div class="page-head page-head--sub">' +
      '<div class="head-row"><button class="back-btn" data-action="back-me" aria-label="返回我的">' + icon('back') + '</button>' +
      '<span class="mini-pill">' + trips.length + ' 条行程</span></div>' +
      '<span class="eyebrow" style="margin-top:16px">SPENDING</span>' +
      '<h1 class="page-title">消费统计</h1>' +
      '<p class="page-desc">把每次出发的花费放在一起看，下一次会更有数。</p></div>' +
      '<div class="stats-summary">' +
      '<div class="trip-kicker">ALL TRIPS</div>' +
      '<div class="stats-total">¥' + formatMoney(total) + '<small>元</small></div>' +
      '<p>' + trips.length + ' 条行程 · ' + totalDays + ' 天 · ' + cityList.length + ' 座城</p>' +
      '<div class="stats-summary-row">' +
      '<span><b>¥' + formatMoney(perPersonPerDay) + '</b>人均每天</span>' +
      '<span><b>¥' + formatMoney(avgTrip) + '</b>每条平均</span>' +
      '<span><b>' + dayHoursLabel(totalMinutes) + '</b>行程总时长</span>' +
      '</div></div>' +
      '<section class="chart-card">' +
      '<div class="block-head"><h3>累计花费构成</h3><span>四类支出</span></div>' +
      '<div class="donut-row">' +
      donutSvg(pairs, total, '累计花费', '¥' + formatMoney(total), trips.length + ' 条行程') +
      '<div class="legend">' + budgetLegendHtml(pairs, total) + '</div>' +
      '</div></section>' +
      '<section class="chart-card">' +
      '<div class="block-head"><h3>行程花费排行</h3><span>从高到低</span></div>' +
      '<div class="rank-list">' + ranking + '</div></section>' +
      '<section class="chart-card">' +
      '<div class="block-head"><h3>城市分布</h3><span>' + cityList.length + ' 座城</span></div>' +
      '<div class="city-dist">' + cityList.map(function (item) {
        return '<span class="dist-chip">' + esc(item.name) + '<b>' + item.count + '</b></span>';
      }).join('') + '</div></section>' +
      '<div class="highlight-grid">' +
      '<div class="highlight-card"><div class="highlight-label">最省的一条</div>' +
      '<h4>' + esc(cheapest.title) + '</h4><div class="highlight-amount">¥' + formatMoney(cheapest.budget.total) + '<small>元</small></div></div>' +
      '<div class="highlight-card"><div class="highlight-label">最贵的一条</div>' +
      '<h4>' + esc(priciest.title) + '</h4><div class="highlight-amount">¥' + formatMoney(priciest.budget.total) + '<small>元</small></div></div>' +
      '</div>' +
      '<p class="list-note" style="margin-top:16px">统计只包含已保存的行程 · 不含城际大交通</p>' +
      '</div>';
    return { html: html, title: '消费统计', tab: 'me' };
  }

  /* ------------------------------------------------------------------ *
   * 景点详情 / 收藏
   * ------------------------------------------------------------------ */

  function favoriteButtonHtml(spot, floating) {
    var fav = state.favorites.indexOf(spot.id) >= 0;
    if (floating) {
      return '<button class="float-btn float-btn--right' + (fav ? ' is-fav is-on' : '') + '" data-action="favorite" ' +
        'data-id="' + esc(spot.id) + '" aria-label="' + (fav ? '取消收藏' : '收藏景点') + '" aria-pressed="' + fav + '">' +
        icon('heart') + '</button>';
    }
    return '<button class="btn btn-outline' + (fav ? ' is-fav' : '') + '" data-action="favorite" data-id="' + esc(spot.id) + '" ' +
      'aria-pressed="' + fav + '">' + icon('heart') + (fav ? '已收藏' : '收藏') + '</button>';
  }

  function pageSpot(route) {
    var spot = findSpot(route.id);
    if (!spot) {
      return pageNotFound('这处景点可能改了名字，或者还没有收录。');
    }
    var facts = '<div class="fact-grid">' +
      '<div class="fact"><span class="fact-ic">' + icon('ticket') + '</span><div class="fact-main"><span>门票</span><b>' +
      (spot.price === 0 ? '免费' : '¥' + spot.price) + '</b></div></div>' +
      '<div class="fact"><span class="fact-ic">' + icon('clock') + '</span><div class="fact-main"><span>开放时间</span><b>' + esc(spot.hours) + '</b></div></div>' +
      '<div class="fact"><span class="fact-ic">' + icon('route') + '</span><div class="fact-main"><span>建议时长</span><b>' + durationLabel(spot.durationMin) + '</b></div></div>' +
      '<div class="fact"><span class="fact-ic">' + icon('star') + '</span><div class="fact-main"><span>评分 · 等级</span><b>' + spot.rating.toFixed(1) + ' · ' + esc(spot.level) + '</b></div></div>' +
      '</div>';
    var highlights = (spot.highlights || []).map(function (text, index) {
      return '<div class="hl-item"><span class="hl-num">' + pad2(index + 1) + '</span><span>' + esc(text) + '</span></div>';
    }).join('');
    var html = '<div class="page spot-page">' +
      '<div class="detail-hero">' +
      media(IMG.spot(spot.id), spot.name) +
      '<div class="detail-hero-shade"></div>' +
      '<button class="float-btn" data-action="back-discover" aria-label="返回发现">' + icon('back') + '</button>' +
      favoriteButtonHtml(spot, true) +
      '<div class="detail-hero-copy">' +
      '<div class="detail-hero-top"><span>' + esc(spot.city) + '</span><span>' + esc(spot.category) + '</span><span>' + esc(spot.level) + '</span></div>' +
      '<h1>' + esc(spot.name) + '</h1>' +
      '<p>' + esc(spot.summary) + '</p>' +
      '</div></div>' +
      facts +
      '<div class="detail-card"><h2>' + icon('scroll') + '为什么值得去</h2>' +
      '<p>' + esc(spot.summary) + '</p>' +
      '<div class="hl-list">' + highlights + '</div>' +
      '<div class="sheet-tags" style="margin-top:12px">' + (spot.tags || []).map(function (tag) {
        return '<span>' + esc(tag) + '</span>';
      }).join('') + '</div></div>' +
      '<div class="detail-card"><h2>' + icon('compass') + '怎么安排更值</h2><div class="detail-tips">' +
      '<div class="detail-tip"><span>最佳季节</span><p>' + esc(spot.best) + '</p></div>' +
      '<div class="detail-tip"><span>实用提示</span><p>' + esc(spot.tip) + '</p></div>' +
      '<div class="detail-tip"><span>搭配玩法</span><p>' + esc(spot.combo) + '</p></div>' +
      '</div></div>' +
      '<div class="detail-card"><h2>' + icon('pin') + '到达与地址</h2><p>' + esc(spot.address) + '</p>' +
      '<div class="trip-meta" style="margin-top:8px"><span>' + icon('clock') + esc(spot.hours) + '</span>' +
      '<span>' + icon('ticket') + (spot.price === 0 ? '免费' : '¥' + spot.price) + '</span></div></div>' +
      '<div class="detail-actions">' + favoriteButtonHtml(spot, false) +
      '<button class="btn btn-primary" data-action="add-plan" data-id="' + esc(spot.id) + '">' + icon('spark') + '加入规划</button></div>' +
      '<button class="btn btn-ghost btn-block" style="width:calc(100% - 40px);margin:10px 20px 0" data-action="go-city" data-city="' + esc(spot.city) + '">' +
      icon('scroll') + '看看' + esc(spot.city) + '的城市文化</button>' +
      '<p class="list-note" style="margin-top:16px">门票与开放时间来自 App 数据层，出行前请以景区公告为准</p>' +
      '</div>';
    return { html: html, title: spot.name, tab: 'discover' };
  }

  function pageFavorites() {
    var spots = state.favorites.map(findSpot).filter(Boolean);
    var html = '<div class="page fav-page">' +
      '<div class="page-head page-head--sub">' +
      '<div class="head-row"><button class="back-btn" data-action="back-me" aria-label="返回我的">' + icon('back') + '</button>' +
      '<span class="mini-pill">' + icon('heart') + spots.length + ' 处</span></div>' +
      '<span class="eyebrow" style="margin-top:16px">MY FAVORITES</span>' +
      '<h1 class="page-title">收藏景点</h1>' +
      '<p class="page-desc">先收好想去的地方，下次规划时就不用再找。</p>' +
      '</div>' +
      (spots.length ? '<div class="spot-list">' + spots.map(function (spot) {
        return spotRow(spot);
      }).join('') + '</div>' :
        '<div class="empty"><div class="empty-art">' + icon('heart') + '</div>' +
        '<div class="empty-title">还没有收藏景点</div>' +
        '<p class="empty-desc">在发现页点开任意景点，点心形按钮就能收进这里。</p>' +
        '<button class="btn btn-primary btn-sm" data-action="go-discover">去发现</button></div>') +
      '</div>';
    return { html: html, title: '收藏景点', tab: 'me' };
  }

  function pageNotFound(message) {
    var html = '<div class="page">' +
      '<div class="page-head page-head--sub">' +
      '<div class="head-row"><button class="back-btn" data-action="back-discover" aria-label="返回发现">' + icon('back') + '</button>' +
      '<span class="mini-pill">404</span></div>' +
      '<span class="eyebrow" style="margin-top:16px">LOST IN HENAN</span>' +
      '<h1 class="page-title">走岔了</h1>' +
      '<p class="page-desc">' + esc(message || '这条小路还没有收录，回到发现页继续逛吧。') + '</p>' +
      '</div>' +
      '<div class="empty"><div class="empty-art">' + icon('compass') + '</div>' +
      '<div class="empty-title">没有找到这个页面</div><p class="empty-desc">可能是链接过期，或内容还没准备好。</p>' +
      '<button class="btn btn-primary btn-sm" data-action="back-discover">回到发现</button></div></div>';
    return { html: html, title: '页面未找到', tab: 'discover' };
  }

  /* ------------------------------------------------------------------ *
   * 底部弹层
   * ------------------------------------------------------------------ */

  function sheetCoverHtml(src, alt) {
    if (src) {
      return '<div class="sheet-cover">' + media(src, alt) + '<div class="sheet-cover-shade"></div></div>';
    }
    return '<div class="sheet-cover-pattern"><span>' + esc(String(alt || '豫').charAt(0)) + '</span></div>';
  }

  function openSheet(content) {
    var layer = document.getElementById('sheetLayer');
    var panel = document.getElementById('sheetPanel');
    if (!layer || !panel) {
      return;
    }
    panel.innerHTML = '<div class="sheet-grip"></div>' +
      '<button class="sheet-close" data-action="close-sheet" aria-label="关闭详情">' + icon('close') + '</button>' +
      content;
    layer.classList.add('open');
    layer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    panel.scrollTop = 0;
  }

  function closeSheet() {
    var layer = document.getElementById('sheetLayer');
    if (!layer) {
      return;
    }
    layer.classList.remove('open');
    layer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  function openCultureSheet(type, city, id) {
    var culture = findCulture(city);
    if (!culture) {
      return;
    }
    var list = type === 'perf' ? culture.performances : culture.crafts;
    var item = null;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) {
        item = list[i];
        break;
      }
    }
    if (!item) {
      return;
    }
    var cover = sheetCoverHtml(IMG.culture(item.img), item.name);
    var html = cover +
      '<div class="sheet-body">' +
      '<div class="sheet-badges"><span>' + esc(item.kind) + '</span>' +
      '<span class="badge-soft">' + esc(item.heritage) + '</span>' +
      '<span class="badge-soft">' + esc(city) + '</span></div>' +
      '<h2 class="sheet-title">' + esc(item.name) + '</h2>' +
      '<div class="sheet-facts">' +
      '<div class="sheet-fact">' + icon('pin') + '<div><span>地点</span><b>' + esc(item.place) + '</b></div></div>' +
      '<div class="sheet-fact">' + icon('clock') + '<div><span>时间</span><b>' + esc(item.when) + '</b></div></div>' +
      '</div>' +
      '<p class="sheet-text">' + esc(item.intro) + '</p>' +
      '<div class="sheet-label">' + icon('scroll') + '细看</div>' +
      '<p class="sheet-text">' + esc(item.detail) + '</p>' +
      '<div class="sheet-tags">' + (item.tags || []).map(function (tag) {
        return '<span>' + esc(tag) + '</span>';
      }).join('') + '</div>' +
      '</div>';
    openSheet(html);
  }

  function openTasteSheet(id) {
    var dish = findDish(id);
    if (!dish) {
      return;
    }
    var html = sheetCoverHtml(IMG.food(dish.id), dish.name) +
      '<div class="sheet-body">' +
      '<div class="sheet-badges"><span>' + esc(dish.city) + '</span><span>' + esc(dish.kind) + '</span>' +
      '<span class="badge-soft">人均 ¥' + dish.price + '</span>' +
      '<span class="badge-soft sheet-spicy spicy">' + spicyDots(dish.spicy) + spicyLabel(dish.spicy) + '</span></div>' +
      '<h2 class="sheet-title">' + esc(dish.name) + '</h2>' +
      '<p class="sheet-sub">' + esc(dish.city) + ' · ' + esc(dish.kind) + ' · 人均 ¥' + dish.price + '</p>' +
      '<p class="sheet-text">' + esc(dish.desc) + '</p>' +
      '<div class="sheet-label">' + icon('scroll') + '来历</div>' +
      '<p class="sheet-text">' + esc(dish.story) + '</p>' +
      '<div class="sheet-facts">' +
      '<div class="sheet-fact">' + icon('pin') + '<div><span>去哪儿吃</span><b>' + esc(dish.where) + '</b></div></div>' +
      '<div class="sheet-fact">' + icon('bowl') + '<div><span>推荐搭配</span><b>' + esc(dish.pairing) + '</b></div></div>' +
      '</div>' +
      '<div class="sheet-tags">' + (dish.tags || []).map(function (tag) {
        return '<span>' + esc(tag) + '</span>';
      }).join('') + '</div>' +
      '</div>';
    openSheet(html);
  }

  function openTreasureSheet(id) {
    var item = findTreasure(id);
    if (!item) {
      return;
    }
    var html = sheetCoverHtml(IMG.spec(item.id), item.name) +
      '<div class="sheet-body">' +
      '<div class="sheet-badges"><span>' + esc(item.city) + '</span><span>' + esc(item.kind) + '</span>' +
      '<span class="badge-soft">' + esc(item.price) + '</span></div>' +
      '<h2 class="sheet-title">' + esc(item.name) + '</h2>' +
      '<p class="sheet-text">' + esc(item.desc) + '</p>' +
      '<div class="sheet-label">' + icon('scroll') + '来历</div>' +
      '<p class="sheet-text">' + esc(item.story) + '</p>' +
      '<div class="sheet-label">' + icon('info') + '选购提示</div>' +
      '<p class="sheet-text">' + esc(item.tip) + '</p>' +
      '<div class="sheet-tags">' + (item.tags || []).map(function (tag) {
        return '<span>' + esc(tag) + '</span>';
      }).join('') + '</div>' +
      '</div>';
    openSheet(html);
  }

  /* ------------------------------------------------------------------ *
   * 收藏 / 保存
   * ------------------------------------------------------------------ */

  function updateFavoriteButtons(id) {
    var fav = state.favorites.indexOf(id) >= 0;
    $all('[data-action="favorite"]').forEach(function (btn) {
      if (btn.getAttribute('data-id') !== id) {
        return;
      }
      btn.classList.toggle('is-fav', fav);
      if (btn.classList.contains('float-btn')) {
        btn.classList.toggle('is-on', fav);
        btn.innerHTML = icon('heart');
      } else {
        btn.innerHTML = icon('heart') + (fav ? '已收藏' : '收藏');
      }
      btn.setAttribute('aria-pressed', String(fav));
      btn.setAttribute('aria-label', fav ? '取消收藏' : '收藏景点');
    });
  }

  function toggleFavorite(id) {
    if (!findSpot(id)) {
      return;
    }
    var index = state.favorites.indexOf(id);
    var fav;
    if (index >= 0) {
      state.favorites.splice(index, 1);
      fav = false;
    } else {
      state.favorites.unshift(id);
      fav = true;
    }
    writeJSON('henan_favs', state.favorites);
    showToast(fav ? '已收藏到「我的」' : '已取消收藏');
    if (state.route && state.route.name === 'favorites') {
      render();
      return;
    }
    updateFavoriteButtons(id);
  }

  function saveCurrentTrip() {
    var trip = state.currentPlan;
    if (!trip) {
      return;
    }
    if (isTripSaved(trip.id)) {
      showToast('这条行程已经保存过了');
      return;
    }
    state.trips.unshift(trip);
    if (!writeJSON('henan_trips', state.trips)) {
      state.trips.shift();
      showToast('浏览器未允许本地存储，保存失败');
      return;
    }
    showToast('行程已保存到「行程」');
    var badge = document.getElementById('tripSavedBadge');
    if (badge) {
      badge.textContent = '已保存';
    }
    var actions = document.querySelector('.trip-actions');
    if (actions) {
      actions.outerHTML = tripActionsHtml(trip, true);
    }
  }

  function deleteTrip(id) {
    var target = findTripById(id);
    if (!target) {
      return;
    }
    if (!window.confirm('删除这条行程？此操作不可撤销。')) {
      return;
    }
    state.trips = state.trips.filter(function (trip) {
      return trip.id !== id;
    });
    writeJSON('henan_trips', state.trips);
    if (state.currentPlan && state.currentPlan.id === id) {
      state.currentPlan = null;
    }
    showToast('行程已删除');
    navigate('#/trips');
  }

  function addSpotToPlan(id) {
    var spot = findSpot(id);
    if (!spot) {
      return;
    }
    state.planner = freshPlanner();
    state.planner.cities = [spot.city];
    state.planner.spotIds = [spot.id];
    state.planner.step = 2;
    showToast('已把「' + spot.name + '」带进规划');
    navigate('#/plan');
  }

  /* ------------------------------------------------------------------ *
   * 点击 / 输入
   * ------------------------------------------------------------------ */

  function closeSearchPanel() {
    var panel = document.getElementById('searchPanel');
    if (panel) {
      panel.hidden = true;
    }
  }

  function resetFilters() {
    state.ui.query = '';
    state.ui.category = '全部';
    state.ui.city = '';
    var input = document.getElementById('spotSearch');
    if (input) {
      input.value = '';
    }
    $all('[data-cat]').forEach(function (chip) {
      chip.classList.toggle('active', chip.getAttribute('data-cat') === '全部');
    });
    try {
      window.history.replaceState(null, '', '#/discover');
    } catch (err) {
      /* ignore */
    }
    applySpotFilters();
  }

  function handleAction(action, el) {
    switch (action) {
      case 'close-sheet':
        closeSheet();
        break;
      case 'back-discover':
        navigate('#/discover');
        break;
      case 'back-trips':
        navigate('#/trips');
        break;
      case 'back-me':
        navigate('#/me');
        break;
      case 'go-discover':
        navigate('#/discover');
        break;
      case 'go-spot':
        navigate('#/spot/' + encodeURIComponent(el.getAttribute('data-id')));
        break;
      case 'go-trip':
        navigate('#/trip/' + encodeURIComponent(el.getAttribute('data-id')));
        break;
      case 'go-city':
        navigate('#/city/' + encodeURIComponent(el.getAttribute('data-city')));
        break;
      case 'go-taste': {
        var tasteCity = el.getAttribute('data-city');
        navigate('#/taste' + (tasteCity ? '?city=' + encodeURIComponent(tasteCity) : ''));
        break;
      }
      case 'go-plan':
        navigate('#/plan');
        break;
      case 'go-trips':
        navigate('#/trips');
        break;
      case 'go-me':
        navigate('#/me');
        break;
      case 'go-stats':
        navigate('#/stats');
        break;
      case 'go-favorites':
        navigate('#/favorites');
        break;
      case 'city-all-spots':
        navigate('#/discover?city=' + encodeURIComponent(el.getAttribute('data-city')));
        break;
      case 'slide':
        updateHero(parseInt(el.getAttribute('data-index'), 10) || 0);
        startHeroTimer();
        break;
      case 'map-city':
        selectMapCity(el.getAttribute('data-city'));
        break;
      case 'map-close': {
        var strip = document.getElementById('mapStrip');
        if (strip) {
          strip.classList.add('is-hidden');
          strip.innerHTML = '';
        }
        state.ui.mapCity = '';
        $all('.map-city').forEach(function (node) {
          node.classList.remove('is-active');
        });
        break;
      }
      case 'route-plan': {
        var route = findRoute(el.getAttribute('data-id'));
        if (route) {
          applyRouteToPlanner(route);
          navigate('#/plan?route=' + encodeURIComponent(route.id));
        }
        break;
      }
      case 'search-clear': {
        state.ui.query = '';
        var search = document.getElementById('spotSearch');
        if (search) {
          search.value = '';
          search.focus();
        }
        applySpotFilters();
        break;
      }
      case 'search-all':
        closeSearchPanel();
        scrollToSpotList();
        break;
      case 'reset-filters':
        resetFilters();
        break;
      case 'chip-cat': {
        var cat = el.getAttribute('data-cat');
        state.ui.category = cat;
        $all('[data-cat]').forEach(function (chip) {
          chip.classList.toggle('active', chip.getAttribute('data-cat') === cat);
        });
        applySpotFilters();
        break;
      }
      case 'clear-city-filter':
        state.ui.city = '';
        try {
          window.history.replaceState(null, '', '#/discover');
        } catch (err) {
          /* ignore */
        }
        applySpotFilters();
        break;
      case 'culture-sheet':
        openCultureSheet(el.getAttribute('data-type'), el.getAttribute('data-city'), el.getAttribute('data-entry'));
        break;
      case 'taste-sheet':
        openTasteSheet(el.getAttribute('data-id'));
        break;
      case 'treasure-sheet':
        openTreasureSheet(el.getAttribute('data-id'));
        break;
      case 'taste-city':
        state.ui.tasteCity = el.getAttribute('data-city') || '全部';
        refreshTaste();
        break;
      case 'plan-city':
        togglePlannerCity(el.getAttribute('data-city'));
        refreshPlan(false);
        break;
      case 'plan-spot':
        togglePlannerSpot(el.getAttribute('data-id'));
        refreshPlan(false);
        break;
      case 'plan-all-cities':
        state.planner.cities = CITIES.map(function (city) { return city.name; });
        refreshPlan(false);
        break;
      case 'plan-clear-cities':
        state.planner.cities = [];
        state.planner.spotIds = [];
        refreshPlan(false);
        break;
      case 'plan-all':
        state.planner.spotIds = unique(spotsForPlanner().map(function (spot) { return spot.id; }));
        refreshPlan(false);
        break;
      case 'plan-clear':
        state.planner.spotIds = [];
        refreshPlan(false);
        break;
      case 'plan-days':
        state.planner.days = clamp(parseInt(el.getAttribute('data-value'), 10) || 3, 1, 7);
        refreshPlan(false);
        break;
      case 'plan-pace':
        state.planner.pace = el.getAttribute('data-value') || '标准';
        refreshPlan(false);
        break;
      case 'plan-budget':
        state.planner.budget = el.getAttribute('data-value') || '舒适';
        refreshPlan(false);
        break;
      case 'plan-travelers': {
        var delta = parseInt(el.getAttribute('data-delta'), 10) || 0;
        state.planner.travelers = clamp(state.planner.travelers + delta, 1, 6);
        refreshPlan(false);
        break;
      }
      case 'plan-start':
        state.planner.start = el.getAttribute('data-value') || '08:30';
        refreshPlan(false);
        break;
      case 'plan-next':
        if (state.planner.step === 1) {
          if (!state.planner.cities.length) {
            showToast('至少选择一座城市');
            break;
          }
          state.planner.step = 2;
        } else if (state.planner.step === 2) {
          if (!state.planner.spotIds.length) {
            showToast('至少选择一处景点');
            break;
          }
          state.planner.step = 3;
        }
        refreshPlan(true);
        break;
      case 'plan-back':
        state.planner.step = Math.max(1, state.planner.step - 1);
        refreshPlan(true);
        break;
      case 'plan-generate':
        generateAndOpen();
        break;
      case 'clear-route':
        clearRouteBanner();
        break;
      case 'save-trip':
        saveCurrentTrip();
        break;
      case 'delete-trip':
        deleteTrip(el.getAttribute('data-id'));
        break;
      case 'favorite':
        toggleFavorite(el.getAttribute('data-id'));
        break;
      case 'add-plan':
        addSpotToPlan(el.getAttribute('data-id'));
        break;
      case 'theme': {
        var index = parseInt(el.getAttribute('data-index'), 10);
        if (isNaN(index) || !THEMES[index]) {
          break;
        }
        applyTheme(index, true);
        $all('.theme-card').forEach(function (card, n) {
          card.classList.toggle('active', n === index);
          card.setAttribute('aria-pressed', String(n === index));
        });
        var themeName = document.getElementById('themeCurrentName');
        if (themeName) {
          themeName.textContent = THEMES[index].name;
        }
        showToast('已切换 · ' + THEMES[index].name);
        break;
      }
      case 'about':
        showToast('豫行 H5 预览版 v1.0 · 数据来自 App 本地数据层');
        break;
      default:
        break;
    }
  }

  function onClick(event) {
    var target = event.target;
    if (!target || !target.closest) {
      return;
    }
    var tab = target.closest('.tab');
    if (tab) {
      if (tab.classList.contains('active') && window.location.hash === tab.getAttribute('href')) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      closeSearchPanel();
      return;
    }
    var el = target.closest('[data-action]');
    if (!el) {
      closeSearchPanel();
      return;
    }
    var action = el.getAttribute('data-action');
    handleAction(action, el);
    if (!target.closest('.search-shell')) {
      closeSearchPanel();
    }
  }

  function onInput(event) {
    if (event.target && event.target.id === 'spotSearch') {
      state.ui.query = event.target.value;
      applySpotFilters();
    }
  }

  function onKeydown(event) {
    if (event.key === 'Escape') {
      closeSheet();
      closeSearchPanel();
      return;
    }
    if (event.key === 'Enter' && event.target && event.target.id === 'spotSearch') {
      event.preventDefault();
      closeSearchPanel();
      scrollToSpotList();
    }
  }

  /* ------------------------------------------------------------------ *
   * 渲染入口
   * ------------------------------------------------------------------ */

  function render() {
    if (state.heroTimer) {
      clearInterval(state.heroTimer);
      state.heroTimer = null;
    }
    var route = parseRoute();
    state.route = route;
    var page;
    switch (route.name) {
      case 'discover':
        page = pageDiscover(route);
        break;
      case 'city':
        page = pageCity(route);
        break;
      case 'taste':
        page = pageTaste(route);
        break;
      case 'plan':
        page = pagePlan(route);
        break;
      case 'trips':
        page = pageTrips();
        break;
      case 'trip':
        page = pageTrip(route);
        break;
      case 'me':
        page = pageMe();
        break;
      case 'stats':
        page = pageStats();
        break;
      case 'spot':
        page = pageSpot(route);
        break;
      case 'favorites':
        page = pageFavorites();
        break;
      default:
        page = pageNotFound();
        break;
    }
    var view = document.getElementById('view');
    if (!view) {
      return;
    }
    view.innerHTML = page.html;
    view.classList.remove('anim');
    void view.offsetWidth;
    view.classList.add('anim');
    setActiveTab(page.tab || 'discover');
    document.title = (page.title || '豫行') + ' · 豫行';
    closeSheet();
    window.scrollTo(0, 0);
    if (route.name === 'discover') {
      initDiscover(route);
    }
  }

  function init() {
    var storedTheme = readJSON('henan_theme', 0);
    var themeIndex = clamp(parseInt(storedTheme, 10) || 0, 0, THEMES.length - 1);
    applyTheme(themeIndex, false);
    if (!window.location.hash) {
      try {
        window.history.replaceState(null, '', '#/discover');
      } catch (err) {
        /* ignore */
      }
    }
    window.addEventListener('hashchange', render);
    document.addEventListener('click', onClick);
    document.addEventListener('input', onInput);
    document.addEventListener('keydown', onKeydown);
    render();
  }

  init();

})();
