// Shared helpers for index.html, volunteer.html and suggestions.html.
// Everything lives inside window.NK so it cannot clash with data.js.
(function () {
  const TEXT = {
    dashboard: ['Dashboard', 'ڈیش بورڈ'], tickets: ['Issues', 'مسائل'], map: ['Map', 'نقشہ'],
    volunteer: ['Volunteer', 'رضاکار'], suggestions: ['Suggestions', 'تجاویز'],
    // welcome page
    heroTitle: ['See a problem on your street? Help fix it.', 'گلی میں کوئی مسئلہ ہے؟ حل میں حصہ لیں۔'],
    heroBody: ['Report broken streetlights, garbage, leaks and potholes in Lahore, follow what happens next, and join neighbours who are already helping.', 'لاہور میں خراب اسٹریٹ لائٹ، کچرے، پانی کے رساؤ اور ٹوٹی سڑکوں کی اطلاع دیں، پیش رفت دیکھیں اور مدد کرنے والے پڑوسیوں کا ساتھ دیں۔'],
    values: ['Built on Quaid-e-Azam’s principle of discipline, duty and public service.', 'قائداعظم کے اصول نظم و ضبط، فرض اور عوامی خدمت پر مبنی۔'],
    signupCta: ['Create an account', 'اکاؤنٹ بنائیں'],
    recent: ['Recent activity', 'حالیہ سرگرمی'], justNow: ['Just now', 'ابھی ابھی'],
    waysTitle: ['Three ways to look after your area', 'اپنے علاقے کا خیال رکھنے کے تین طریقے'],
    way1: ['Report an issue', 'مسئلے کی اطلاع دیں'], way1b: ['Add the place, the problem and a photo.', 'جگہ، مسئلہ اور تصویر شامل کریں۔'],
    way2: ['Check the map', 'نقشہ دیکھیں'], way2b: ['See what is open and what has been fixed nearby.', 'دیکھیں کہ قریب کیا باقی ہے اور کیا حل ہو چکا ہے۔'],
    way3: ['Join an event', 'سرگرمی میں شامل ہوں'], way3b: ['Give a few hours to a clean-up or planting day.', 'صفائی یا شجرکاری کے لیے چند گھنٹے دیں۔'],
    signup: ['Create a demo account', 'ڈیمو اکاؤنٹ بنائیں'],
    signupNote: ['This is a demo. Your details stay in this browser.', 'یہ ایک ڈیمو ہے۔ آپ کی معلومات اسی براؤزر میں رہتی ہیں۔'],
    name: ['Name', 'نام'], email: ['Email', 'ای میل'], area: ['Area', 'علاقہ'], chooseArea: ['Choose your area', 'اپنا علاقہ منتخب کریں'],
    create: ['Create account', 'اکاؤنٹ بنائیں'], judge: ['Continue as Judge / Guest', 'بطور جج / مہمان جاری رکھیں'],
    back: ['Welcome back, {n}', 'خوش آمدید، {n}'], open: ['Open dashboard', 'ڈیش بورڈ کھولیں'], other: ['Use a different account', 'دوسرا اکاؤنٹ استعمال کریں'],
    // dashboard
    hi: ['Welcome, {n}', 'خوش آمدید، {n}'], judgeName: ['Judge', 'جج'], dashTitle: ['Your community at a glance', 'آپ کا علاقہ ایک نظر میں'],
    dashBody: ['What people have reported in Lahore, and what is being done about it.', 'لاہور میں لوگوں نے کیا رپورٹ کیا اور اس پر کیا ہو رہا ہے۔'],
    report: ['Report an issue', 'مسئلے کی اطلاع دیں'], viewMap: ['View map', 'نقشہ دیکھیں'], viewAll: ['View all', 'سب دیکھیں'],
    dTotal: ['Total reports', 'کل اطلاعات'], dOpen: ['Open issues', 'زیر التوا مسائل'], dProgress: ['In progress', 'جاری'], dResolved: ['Resolved', 'حل شدہ'], dVolunteers: ['Volunteers', 'رضاکار'],
    byCategory: ['Reports by category', 'قسم کے لحاظ سے اطلاعات'], nextEvent: ['Next volunteer event', 'اگلی رضاکارانہ سرگرمی'], seeEvents: ['See all events', 'تمام سرگرمیاں دیکھیں'],
    // issues page
    tixTitle: ['Issues in your community', 'آپ کے علاقے کے مسائل'], tixBody: ['Report a problem, or upvote one that affects you too.', 'مسئلے کی اطلاع دیں، یا جو مسئلہ آپ کو بھی ہے اسے ووٹ دیں۔'],
    allStatus: ['All issues', 'تمام مسائل'], allCategories: ['All categories', 'تمام اقسام'], none: ['No issues match these filters.', 'ان فلٹرز سے کوئی مسئلہ نہیں ملا۔'],
    title: ['What is the problem?', 'مسئلہ کیا ہے؟'], category: ['Category', 'قسم'], chooseCategory: ['Choose a category', 'قسم منتخب کریں'], urgency: ['Urgency', 'اہمیت'], chooseUrgency: ['Choose urgency', 'اہمیت منتخب کریں'],
    street: ['Street or landmark', 'گلی یا قریبی جگہ'], describe: ['Describe it', 'تفصیل'], photo: ['Photo (optional)', 'تصویر (اختیاری)'], send: ['Submit report', 'اطلاع جمع کرائیں'],
    sent: ['Report {n} submitted', 'اطلاع {n} جمع ہو گئی'], urgencyIs: ['{n} urgency', 'اہمیت: {n}'], photoOf: ['Photo of: {n}', 'تصویر: {n}'],
    toProgress: ['Start work', 'کام شروع کریں'], toResolved: ['Mark resolved', 'حل شدہ قرار دیں'], toOpen: ['Reopen', 'دوبارہ کھولیں'], onMap: ['Show on map', 'نقشے پر دیکھیں'],
    ePhoto: ['This file is not a photo we can open. Try a JPG or PNG.', 'یہ تصویر نہیں کھل سکی۔ JPG یا PNG استعمال کریں۔'], eFull: ['Could not save. Try again without the photo.', 'محفوظ نہیں ہو سکا۔ تصویر کے بغیر کوشش کریں۔'],
    // map page
    mapTitle: ['Community map', 'علاقے کا نقشہ'], mapBody: ['Tap a pin to see the problem and whether it has been fixed.', 'مسئلہ اور اس کی صورتحال دیکھنے کے لیے پن دبائیں۔'],
    openIssue: ['Open this issue', 'یہ مسئلہ کھولیں'], votes: ['{n} upvotes', '{n} ووٹ'], noMap: ['The map needs internet. Connect and refresh the page.', 'نقشے کے لیے انٹرنیٹ چاہیے۔ کنکشن کے بعد صفحہ تازہ کریں۔'],
    // volunteer page
    volTitle: ['Give a few hours to your neighbourhood', 'اپنے محلے کو چند گھنٹے دیں'],
    volBody: ['Pick an event near you and apply. The volunteer count updates straight away.', 'اپنے قریب کوئی سرگرمی چنیں اور درخواست دیں۔ رضاکاروں کی تعداد فوراً بدل جاتی ہے۔'],
    sJoined: ['Volunteers joined', 'شامل رضاکار'], sNeeded: ['Still needed', 'مزید درکار'], sEvents: ['Events', 'سرگرمیاں'], all: ['All areas', 'تمام علاقے'],
    joined: ['{a} of {b} volunteers joined', '{b} میں سے {a} رضاکار شامل'], left: ['{n} still needed', 'مزید {n} درکار'], full: ['Team is full', 'ٹیم مکمل ہے'],
    apply: ['Apply to volunteer', 'رضاکار بنیں'], applied: ['You have joined', 'آپ شامل ہو چکے ہیں'], applyFor: ['Apply: {n}', 'درخواست: {n}'],
    dummy: ['Use dummy details only. CNIC, contact number and address are checked, then discarded. They are never saved.', 'صرف فرضی معلومات لکھیں۔ شناختی کارڈ، فون اور پتہ محفوظ نہیں کیے جاتے۔'],
    fullName: ['Full name', 'پورا نام'], cnic: ['Dummy CNIC', 'فرضی شناختی کارڈ نمبر'], phone: ['Dummy contact number', 'فرضی فون نمبر'], address: ['House address (made up)', 'گھر کا پتہ (فرضی)'],
    submit: ['Submit application', 'درخواست جمع کرائیں'], cancel: ['Cancel', 'منسوخ کریں'], thanks: ['You joined: {n}', 'آپ شامل ہو گئے: {n}'],
    // suggestions page
    sugTitle: ['What would make your area better?', 'آپ کا علاقہ کیسے بہتر ہو سکتا ہے؟'],
    sugBody: ['Share an idea, and upvote the ones you want to see happen.', 'اپنی تجویز دیں اور پسندیدہ تجاویز کو ووٹ دیں۔'],
    sIdeas: ['Ideas shared', 'کل تجاویز'], sVotes: ['Upvotes', 'کل ووٹ'],
    share: ['Share an idea', 'تجویز دیں'], idea: ['Your idea in one line', 'ایک سطر میں تجویز'], details: ['How would it help?', 'اس سے کیا فائدہ ہوگا؟'],
    post: ['Post suggestion', 'تجویز شائع کریں'], posted: ['Suggestion posted', 'تجویز شائع ہو گئی'], ideas: ['Community ideas', 'عوامی تجاویز'],
    sort: ['Sort ideas', 'ترتیب'], top: ['Most upvoted', 'زیادہ ووٹ'], newest: ['Newest first', 'نئی پہلے'], upvote: ['Upvote', 'ووٹ دیں'],
    // admin page
    admin: ['Admin', 'ایڈمن'], adTitle: ['Admin panel', 'ایڈمن پینل'], adBody: ['Everything saved by NAGRIK in this browser.', 'اس براؤزر میں ناگرک کا محفوظ کردہ تمام ڈیٹا۔'],
    user: ['Username', 'صارف نام'], pass: ['Password', 'پاس ورڈ'], login: ['Log in', 'لاگ اِن'], logout: ['Log out', 'لاگ آؤٹ'],
    demoLogin: ['Demo login: admin / nagrik123', 'ڈیمو لاگ اِن: admin / nagrik123'], eLogin: ['Wrong username or password.', 'صارف نام یا پاس ورڈ غلط ہے۔'],
    search: ['Search', 'تلاش'], empty: ['Nothing to show yet.', 'ابھی دکھانے کو کچھ نہیں۔'], status: ['Status', 'صورتحال'], date: ['Date', 'تاریخ'], votesH: ['Upvotes', 'ووٹ'],
    events: ['Events', 'سرگرمیاں'], event: ['Event', 'سرگرمی'], joinedH: ['Joined', 'شامل'], applications: ['Applications', 'درخواستیں'],
    appNote: ['Names appear only for applications sent from this browser. CNIC, phone and address are never saved.', 'نام صرف اسی براؤزر سے بھیجی گئی درخواستوں کے نظر آتے ہیں۔ شناختی کارڈ، فون اور پتہ محفوظ نہیں ہوتے۔'],
    account: ['Account on this browser', 'اس براؤزر کا اکاؤنٹ'],
    // errors
    eRequired: ['Please fill this in.', 'یہ خانہ پُر کریں۔'], eEmail: ['Enter an email like name@example.com.', 'ای میل اس طرح لکھیں: name@example.com'],
    eCnic: ['Use the dummy CNIC 35202-0000000-0, not a real one.', 'اصلی نہیں، فرضی نمبر 35202-0000000-0 لکھیں۔'], ePhone: ['Use the dummy number 0300-0000000, not a real one.', 'اصلی نہیں، فرضی نمبر 0300-0000000 لکھیں۔'],
    eSave: ['Could not save. Browser storage is full or blocked.', 'محفوظ نہیں ہو سکا۔ براؤزر کی اسٹوریج بھری ہوئی یا بند ہے۔']
  };
  // Fixed words saved in the data, such as areas and statuses
  const WORDS = { 'Model Town': 'ماڈل ٹاؤن', 'Johar Town': 'جوہر ٹاؤن', 'Garden Town': 'گارڈن ٹاؤن',
    'Open': 'زیر التوا', 'In Progress': 'جاری', 'Resolved': 'حل شدہ',
    'Garbage': 'کچرا', 'Streetlight': 'اسٹریٹ لائٹ', 'Water': 'پانی', 'Road': 'سڑک', 'Low': 'کم', 'Medium': 'درمیانی', 'High': 'زیادہ' };

  // ---- localStorage ----
  function load(key, fallback) {
    try { const v = JSON.parse(localStorage.getItem(key)); return v === null ? fallback : v; } catch (e) { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { toast(t('eSave')); return false; }
  }
  // nagrik_lang is stored as plain text: en or ur
  function savedLang() { try { return localStorage.getItem('nagrik_lang'); } catch (e) { return null; } }
  let lang = (savedLang() || '').includes('ur') ? 'ur' : 'en';

  // ---- language ----
  function t(key, values) {
    let s = TEXT[key][lang === 'ur' ? 1 : 0];
    for (const k in values || {}) s = s.replace('{' + k + '}', () => values[k]);
    return s;
  }
  const pick = v => (v && typeof v === 'object' ? v[lang] || v.en : v); // {en, ur} or plain text
  const word = w => (lang === 'ur' && WORDS[w]) || (w === 'In Progress' ? 'In progress' : w);
  const date = d => new Date(d).toLocaleDateString(lang === 'ur' ? 'ur-PK-u-nu-latn' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'long' });
  function ago(time) {
    const hours = Math.floor((Date.now() - time) / 36e5);
    if (hours < 1) return t('justNow');
    const midnight = d => new Date(d).setHours(0, 0, 0, 0);
    const days = hours < 24 ? 0 : Math.round((midnight(Date.now()) - midnight(time)) / 864e5); // calendar days, to match the dates shown
    if (lang === 'ur') return days < 1 ? hours + (hours === 1 ? ' گھنٹہ پہلے' : ' گھنٹے پہلے') : days === 1 ? 'کل' : days + ' دن پہلے';
    return days < 1 ? hours + (hours === 1 ? ' hour ago' : ' hours ago') : days === 1 ? 'Yesterday' : days + ' days ago';
  }
  const datePart = (d, part) => new Date(d).toLocaleDateString(lang === 'ur' ? 'ur-PK-u-nu-latn' : 'en-GB', part);
  const listeners = [];
  function paint() {
    document.documentElement.lang = lang;
    document.body.dir = lang === 'ur' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-t]').forEach(el => { el.textContent = t(el.dataset.t); });
    document.querySelectorAll('.nk-err').forEach(el => { el.textContent = el.dataset.code ? t(el.dataset.code) : ''; });
    nav();
    listeners.forEach(fn => fn());
  }
  function setLang(next) {
    lang = next;
    try { localStorage.setItem('nagrik_lang', next); } catch (e) { /* still works until refresh */ }
    paint();
  }

  // ---- small page helpers ----
  function el(tag, props, ...children) {
    const node = Object.assign(document.createElement(tag), props); // textContent keeps user text safe
    node.append(...children);
    return node;
  }
  function nav() {
    const box = document.getElementById('nk-nav');
    if (!box) return;
    const here = location.pathname.split('/').pop().replace('.html', '');
    const links = el('nav', { className: 'nk-links' });
    ['dashboard', 'tickets', 'map', 'volunteer', 'suggestions'].forEach(p => {
      const a = el('a', { href: p + '.html', textContent: t(p) });
      if (p === here) a.setAttribute('aria-current', 'page');
      links.append(a);
    });
    const btn = el('button', { type: 'button', className: 'nk-lang' + (lang === 'en' ? ' nk-urdu' : ''), textContent: lang === 'en' ? 'اردو' : 'English', onclick: () => { setLang(lang === 'en' ? 'ur' : 'en'); box.querySelector('.nk-lang').focus(); } });
    box.className = 'nk-nav';
    box.replaceChildren(el('div', { className: 'nk-wrap' }, el('a', { className: 'nk-brand', href: 'index.html', textContent: lang === 'ur' ? 'ناگرک' : 'NAGRIK' }), links, btn));
    // On phones the menu scrolls sideways, so slide it to the current page
    const current = links.querySelector('[aria-current]');
    if (current) {
      const c = current.getBoundingClientRect(), m = links.getBoundingClientRect();
      links.scrollLeft += (c.left + c.right - m.left - m.right) / 2;
    }
  }
  // Fills a <select>. The first option is empty and shows firstKey, such as "Choose your area"
  function fillSelect(select, words, firstKey) {
    const value = select.value;
    select.replaceChildren(el('option', { value: '', textContent: t(firstKey) }), ...words.map(w => el('option', { value: w, textContent: word(w) })));
    select.value = value;
  }
  const fillAreas = select => fillSelect(select, Object.keys(NagrikData.AREAS), 'chooseArea');
  // A row of filter buttons. '' means "all"
  function chips(box, words, chosen, allKey, onPick) {
    const all = ['', ...words];
    box.replaceChildren(...all.map(w => {
      const b = el('button', { type: 'button', textContent: w ? word(w) : t(allKey), onclick: () => { onPick(w); box.children[all.indexOf(w)].focus(); } });
      b.setAttribute('aria-pressed', String(w === chosen));
      return b;
    }));
  }
  function statusBadge(status) {
    return el('span', { className: 'nk-status ' + { 'Open': 'open', 'In Progress': 'progress', 'Resolved': 'resolved' }[status], textContent: word(status) });
  }
  function clearErrors(form) {
    form.querySelectorAll('.nk-err').forEach(e => { e.textContent = ''; e.dataset.code = ''; });
    form.querySelectorAll('[aria-invalid]').forEach(e => e.removeAttribute('aria-invalid'));
  }
  // rules: { fieldName: value => errorKey or '' }. Returns true when every field is fine.
  function validate(form, rules) {
    let first = null;
    for (const name in rules) {
      const input = form.elements[name], value = input.value.trim();
      const code = value ? rules[name](value) : 'eRequired';
      const err = document.getElementById(input.id + '-err');
      err.dataset.code = code; err.textContent = code ? t(code) : '';
      input.setAttribute('aria-invalid', String(!!code));
      input.setAttribute('aria-describedby', err.id);
      if (code && !first) first = input;
    }
    if (first) first.focus();
    return !first;
  }
  // Remove a field's error as soon as the person starts correcting it
  document.addEventListener('input', e => {
    if (e.target.getAttribute('aria-invalid') !== 'true') return;
    e.target.removeAttribute('aria-invalid');
    const err = document.getElementById(e.target.id + '-err');
    err.textContent = ''; err.dataset.code = '';
  });
  let timer;
  function toast(message) {
    document.querySelector('.nk-toast')?.remove();
    const box = el('div', { className: 'nk-toast', textContent: message });
    box.setAttribute('role', 'status');
    (document.querySelector('dialog[open]') || document.body).append(box); // an open form covers the rest of the page
    clearTimeout(timer); timer = setTimeout(() => box.remove(), 3500);
  }

  // Redraw when another tab changes something, or when the Back button shows an old copy of the page
  function refresh() { lang = (savedLang() || '').includes('ur') ? 'ur' : 'en'; paint(); }
  window.addEventListener('storage', refresh);
  window.addEventListener('pageshow', e => { if (e.persisted) refresh(); });

  window.NK = { isUrdu: () => lang === 'ur', t, pick, word, date, datePart, ago, load, save, savedLang, setLang, el, fillSelect, fillAreas, chips, statusBadge, clearErrors, validate, toast, start(fn) { listeners.push(fn); paint(); } };
})();
