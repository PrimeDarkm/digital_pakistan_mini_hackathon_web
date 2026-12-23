/* NAGRIK shared data. Every page loads this first with <script src="data.js"></script>.
   All tickets, events and suggestions are read and saved here, so every page shows the same numbers. */
(function () {
  'use strict';
  const HOUR = 36e5, DAY = 24 * HOUR, now = Date.now();
  const AREAS = { 'Model Town': [31.4834, 74.3256], 'Johar Town': [31.4697, 74.2728], 'Garden Town': [31.5010, 74.3218] };
  const CATEGORIES = { Garbage: '#2e8b57', Streetlight: '#f2b134', Water: '#2f7fc1', Road: '#c8372d' }; // map colours
  const STATUSES = ['Open', 'In Progress', 'Resolved'];

  /* ---------- Sample data (made up). Text is { en, ur } so it can switch language. ---------- */
  const TICKETS = [
    { id: 'NG-1001', title: { en: 'Garbage accumulation', ur: 'کچرے کا ڈھیر' }, category: 'Garbage', urgency: 'Medium', area: 'Model Town', address: { en: 'Block C, near the park', ur: 'بلاک سی، پارک کے قریب' }, lat: 31.4845, lng: 74.3241, status: 'Open', createdAt: now - 2 * HOUR, upvotes: 14, description: { en: 'Garbage has been piling up for several days and smells bad.', ur: 'کئی دن سے کچرا جمع ہو رہا ہے اور بدبو آ رہی ہے۔' } },
    { id: 'NG-1002', title: { en: 'Broken streetlight', ur: 'خراب اسٹریٹ لائٹ' }, category: 'Streetlight', urgency: 'Medium', area: 'Johar Town', address: { en: 'Main Boulevard, Block G', ur: 'مین بلیوارڈ، بلاک جی' }, lat: 31.4688, lng: 74.2745, status: 'In Progress', createdAt: now - 26 * HOUR, upvotes: 9, description: { en: 'The streetlight is off and the road is very dark at night.', ur: 'اسٹریٹ لائٹ بند ہے اور رات کو سڑک پر بہت اندھیرا ہوتا ہے۔' } },
    { id: 'NG-1003', title: { en: 'Water leakage', ur: 'پانی کا رساؤ' }, category: 'Water', urgency: 'High', area: 'Garden Town', address: { en: 'Street 4', ur: 'گلی نمبر 4' }, lat: 31.5022, lng: 74.3203, status: 'Resolved', createdAt: now - 3 * DAY, upvotes: 21, description: { en: 'A broken pipe was wasting clean water.', ur: 'ٹوٹے ہوئے پائپ سے صاف پانی ضائع ہو رہا تھا۔' } },
    { id: 'NG-1004', title: { en: 'Pothole on main road', ur: 'مین روڈ پر گڑھا' }, category: 'Road', urgency: 'High', area: 'Johar Town', address: { en: 'College Road', ur: 'کالج روڈ' }, lat: 31.4715, lng: 74.2701, status: 'Open', createdAt: now - 4 * DAY, upvotes: 32, description: { en: 'A deep pothole is causing trouble for bikes and cars.', ur: 'گہرے گڑھے سے موٹر سائیکلوں اور گاڑیوں کو مشکل ہو رہی ہے۔' } },
    { id: 'NG-1005', title: { en: 'Open manhole near school', ur: 'اسکول کے قریب کھلا مین ہول' }, category: 'Road', urgency: 'High', area: 'Model Town', address: { en: 'Block D, near the school gate', ur: 'بلاک ڈی، اسکول گیٹ کے قریب' }, lat: 31.4819, lng: 74.3278, status: 'In Progress', createdAt: now - 5 * DAY, upvotes: 27, description: { en: 'An open manhole is a danger for children.', ur: 'کھلا مین ہول بچوں کے لیے خطرناک ہے۔' } },
    { id: 'NG-1006', title: { en: 'Sewage water on street', ur: 'گلی میں گندا پانی' }, category: 'Water', urgency: 'High', area: 'Garden Town', address: { en: 'Tipu Block', ur: 'ٹیپو بلاک' }, lat: 31.4993, lng: 74.3235, status: 'Open', createdAt: now - 6 * DAY, upvotes: 18, description: { en: 'Sewage water is standing in the street.', ur: 'گلی میں گندا پانی کھڑا ہے۔' } }
  ];
  const EVENTS = [
    { id: 'e1', title: { en: 'Park clean-up morning', ur: 'پارک کی صفائی' }, about: { en: 'Collect litter, sort recyclables and clear the walking track.', ur: 'کچرا اٹھائیں، قابلِ استعمال اشیا الگ کریں اور ٹریک صاف کریں۔' }, area: 'Model Town', date: now + 4 * DAY, required: 20, joined: 12 },
    { id: 'e2', title: { en: 'Tree planting drive', ur: 'شجرکاری مہم' }, about: { en: 'Plant saplings along the service road and set up a watering rota.', ur: 'سروس روڈ کے ساتھ پودے لگائیں اور پانی دینے کی باری طے کریں۔' }, area: 'Johar Town', date: now + 7 * DAY, required: 30, joined: 17 },
    { id: 'e3', title: { en: 'Streetlight survey walk', ur: 'اسٹریٹ لائٹ سروے' }, about: { en: 'Walk the blocks after sunset and list every light that is out.', ur: 'مغرب کے بعد گلیوں کا چکر لگائیں اور خراب لائٹس کی فہرست بنائیں۔' }, area: 'Garden Town', date: now + 9 * DAY, required: 10, joined: 9 },
    { id: 'e4', title: { en: 'Winter clothes collection', ur: 'گرم کپڑوں کی جمع آوری' }, about: { en: 'Sort and pack donated jackets, shawls and blankets.', ur: 'عطیہ کی گئی جیکٹیں، شالیں اور کمبل چھانٹ کر پیک کریں۔' }, area: 'Model Town', date: now + 11 * DAY, required: 15, joined: 6 }
  ];
  const SUGGESTIONS = [
    { id: 's1', title: { en: 'Separate bins for recyclables', ur: 'ری سائیکل اشیا کے لیے الگ ڈبے' }, details: { en: 'Two bins at each market corner would stop plastic from filling the drains.', ur: 'ہر مارکیٹ کے کونے پر دو ڈبے ہوں تو پلاسٹک نالیوں میں نہیں جائے گا۔' }, area: 'Model Town', votes: 34, voted: false, createdAt: now - 3 * DAY },
    { id: 's2', title: { en: 'Speed bumps outside the school', ur: 'اسکول کے باہر اسپیڈ بریکر' }, details: { en: 'Cars rush past at pick-up time. Two marked bumps would slow them down.', ur: 'چھٹی کے وقت گاڑیاں تیز گزرتی ہیں۔ دو نشان زدہ اسپیڈ بریکر رفتار کم کریں گے۔' }, area: 'Johar Town', votes: 27, voted: false, createdAt: now - DAY },
    { id: 's3', title: { en: 'More benches in the park', ur: 'پارک میں مزید بینچ' }, details: { en: 'Older residents need places to rest along the walking track.', ur: 'بزرگ شہریوں کو ٹریک کے ساتھ آرام کی جگہ چاہیے۔' }, area: 'Garden Town', votes: 15, voted: false, createdAt: now - 5 * DAY }
  ];

  /* ---------- Reading and saving ---------- */
  const memory = {}; // used only when the browser blocks localStorage
  function read(key, sample) {
    try {
      const list = JSON.parse(localStorage.getItem(key));
      if (Array.isArray(list)) return list;
    } catch (e) { if (memory[key]) return memory[key]; }
    save(key, sample); // first visit, or damaged data
    return JSON.parse(JSON.stringify(sample));
  }
  // Returns false if the browser could not save (blocked, or storage is full)
  function save(key, list) {
    try { localStorage.setItem(key, JSON.stringify(list)); return true; }
    catch (e) { memory[key] = list; return false; }
  }
  // Find one item by id, change it, save the list. Returns the item, or null if that failed.
  function update(get, key, id, change) {
    const list = get(), item = list.find(x => x.id === id);
    if (!item || change(item) === false) return null;
    return save(key, list) ? item : null;
  }
  // One vote per browser: voting again takes the vote back
  function toggleVote(item, field) { item.voted = !item.voted; item[field] += item.voted ? 1 : -1; }
  function nextId(list, prefix, start) {
    return prefix + (Math.max(start, ...list.map(x => Number(String(x.id).replace(/\D/g, '')) || 0)) + 1);
  }

  /* ---------- Tickets ---------- */
  // Also repairs tickets saved by an older version of the site
  const getTickets = () => read('nagrik_tickets', TICKETS).map(t => ({
    lat: AREAS[t.area]?.[0] ?? 31.485, lng: AREAS[t.area]?.[1] ?? 74.3, address: '', description: '', image: '', urgency: 'Medium', voted: false, ...t,
    title: t.titleUr ? { en: t.title, ur: t.titleUr } : t.title, titleUr: undefined,
    status: STATUSES.includes(t.status) ? t.status : 'Open',
    upvotes: Number(t.upvotes) || 0, createdAt: Number(t.createdAt) || Date.parse(t.date) || now
  }));
  function addTicket(data) {
    const list = getTickets(), near = () => (Math.random() - 0.5) * 0.006; // within about 300 m of the area centre
    const [lat, lng] = AREAS[data.area];
    const ticket = { ...data, id: nextId(list, 'NG-', 1000), status: 'Open', upvotes: 0, voted: false, lat: lat + near(), lng: lng + near(), createdAt: Date.now() };
    return save('nagrik_tickets', [ticket, ...list]) ? ticket : null;
  }
  const voteTicket = id => update(getTickets, 'nagrik_tickets', id, t => toggleVote(t, 'upvotes'));
  // Open -> In Progress -> Resolved -> Open
  const nextTicketStatus = id => update(getTickets, 'nagrik_tickets', id, t => { t.status = STATUSES[(STATUSES.indexOf(t.status) + 1) % 3]; });

  const setTicketStatus = (id, status) => update(getTickets, 'nagrik_tickets', id, t => { if (!STATUSES.includes(status)) return false; t.status = status; });

  /* ---------- Volunteer events ---------- */
  const getEvents = () => read('nagrik_events', EVENTS);
  // Returns null if the event is already full
  const joinEvent = id => update(getEvents, 'nagrik_events', id, e => { if (e.joined >= e.required) return false; e.joined++; });

  /* ---------- Suggestions ---------- */
  const getSuggestions = () => read('nagrik_suggestions', SUGGESTIONS).map(s => ({
    details: '', voted: false, ...s, votes: Number(s.votes ?? s.upvotes) || 0, createdAt: Number(s.createdAt) || Date.parse(s.date) || now
  }));
  function addSuggestion(data) {
    const list = getSuggestions();
    const idea = { ...data, id: nextId(list, 's', 0), votes: 0, voted: false, createdAt: Date.now() };
    return save('nagrik_suggestions', [idea, ...list]) ? idea : null;
  }
  const voteSuggestion = id => update(getSuggestions, 'nagrik_suggestions', id, s => toggleVote(s, 'votes'));

  /* ---------- Numbers for the dashboard ---------- */
  function getStats() {
    const tickets = getTickets(), count = s => tickets.filter(t => t.status === s).length;
    return { total: tickets.length, open: count('Open'), progress: count('In Progress'), resolved: count('Resolved'),
      volunteers: getEvents().reduce((sum, e) => sum + e.joined, 0) };
  }

  window.NagrikData = { AREAS, CATEGORIES, STATUSES, getTickets, addTicket, voteTicket, nextTicketStatus, setTicketStatus,
    getEvents, joinEvent, getSuggestions, addSuggestion, voteSuggestion, getStats };
})();
