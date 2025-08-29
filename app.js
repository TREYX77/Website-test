/* ===== Utilities ===== */
const $ = (q, root=document) => root.querySelector(q);
const $$ = (q, root=document) => Array.from(root.querySelectorAll(q));

/* ===== Persistent settings ===== */
const store = {
  get theme(){ return localStorage.getItem('mado-theme') || 'light'; },
  set theme(v){ localStorage.setItem('mado-theme', v); },
  get lang(){ return localStorage.getItem('mado-lang') || 'en'; },
  set lang(v){ localStorage.setItem('mado-lang', v); },
};

/* ===== Language strings (EN / NL) ===== */
const i18n = {
  en: {
    "nav.home":"Home",
    "nav.menu":"Menu",
    "nav.gallery":"Gallery",
    "nav.about":"About",
    "nav.contact":"Contact",

    "ui.darkMode":"Toggle dark mode",

    "home.headline":"Middle Eastern soul, modern taste.",
    "home.tagline":"Fresh mezze, juicy grills, and sweet desserts — delivered with love.",
    "home.orderNow":"Order Now",
    "home.card1Title":"Classic Mezze",
    "home.card1Text":"Creamy hummus, tabbouleh, baba ghanoush and more.",
    "home.card2Title":"From the Grill",
    "home.card2Text":"Shawarma, kebabs, and charred veggies, cooked to perfection.",
    "home.card3Title":"Sweet Treats",
    "home.card3Text":"Baklava and other desserts to end on a high note.",

    "menu.title":"Our Menu",
    "menu.mezze":"Mezze",
    "menu.mains":"Mains",
    "menu.desserts":"Desserts",

    "dish.hummus.name":"Hummus & Pita",
    "dish.hummus.desc":"Silky chickpea dip with olive oil and warm pita.",
    "dish.tabbouleh.name":"Tabbouleh",
    "dish.tabbouleh.desc":"Parsley, bulgur, tomato and lemon.",
    "dish.shawarma.name":"Chicken Shawarma",
    "dish.shawarma.desc":"Marinated chicken, garlic sauce, pickles.",
    "dish.kebab.name":"Beef Kebab Plate",
    "dish.kebab.desc":"Grilled skewers with rice and salad.",
    "dish.pizza.name":"Margherita Pizza",
    "dish.pizza.desc":"San Marzano tomato, mozzarella, basil.",
    "dish.baklava.name":"Baklava",
    "dish.baklava.desc":"Layers of filo with nuts and syrup.",

    "gallery.title":"Gallery",

    "about.title":"About Mado",
    "about.lead":"A modern home for Levantine flavors and Mediterranean comfort.",
    "about.block1Title":"Our Roots",
    "about.block1Text":"Mado blends Middle Eastern recipes with a clean, contemporary vibe.",
    "about.block2Title":"Our Promise",
    "about.block2Text":"Fresh ingredients, thoughtful cooking, and warm hospitality.",

    "contact.title":"Contact Us",
    "contact.address":"Address",
    "contact.phone":"Phone",
    "contact.email":"Email",
    "contact.formTitle":"Send a Message",

    "form.name":"Your Name",
    "form.email":"Email",
    "form.message":"Message",
    "form.send":"Send",

    "hours.title":"Opening Hours",

    "days.mon":"Monday",
    "days.tue":"Tuesday",
    "days.wed":"Wednesday",
    "days.thu":"Thursday",
    "days.fri":"Friday",
    "days.sat":"Saturday",
    "days.sun":"Sunday",

    "footer.blurb":"Middle Eastern meets modern — dine in or order online.",
    "footer.quickLinks":"Quick Links",
    "footer.follow":"Follow"
  },

  nl: {
    "nav.home":"Home",
    "nav.menu":"Menu",
    "nav.gallery":"Galerij",
    "nav.about":"Over ons",
    "nav.contact":"Contact",

    "ui.darkMode":"Donkere modus",

    "home.headline":"Midden-Oosterse ziel, moderne smaak.",
    "home.tagline":"Verse mezze, sappige grills en zoete desserts — met liefde bezorgd.",
    "home.orderNow":"Bestel nu",
    "home.card1Title":"Klassieke Mezze",
    "home.card1Text":"Romige hummus, tabouleh, baba ganoush en meer.",
    "home.card2Title":"Van de Grill",
    "home.card2Text":"Shawarma, kebabs en gegrilde groenten, perfect bereid.",
    "home.card3Title":"Zoete Verleidingen",
    "home.card3Text":"Baklava en andere desserts om goed af te sluiten.",

    "menu.title":"Ons Menu",
    "menu.mezze":"Mezze",
    "menu.mains":"Hoofdgerechten",
    "menu.desserts":"Desserts",

    "dish.hummus.name":"Hummus & Pita",
    "dish.hummus.desc":"Zijdezachte kikkererwtenpuree met olijfolie en warme pita.",
    "dish.tabbouleh.name":"Tabouleh",
    "dish.tabbouleh.desc":"Peterselie, bulgur, tomaat en citroen.",
    "dish.shawarma.name":"Kip Shawarma",
    "dish.shawarma.desc":"Gemarineerde kip, knoflooksaus, augurk.",
    "dish.kebab.name":"Runderkebab Schotel",
    "dish.kebab.desc":"Gegrilde spiezen met rijst en salade.",
    "dish.pizza.name":"Margherita Pizza",
    "dish.pizza.desc":"San Marzano, mozzarella, basilicum.",
    "dish.baklava.name":"Baklava",
    "dish.baklava.desc":"Lagen filodeeg met noten en siroop.",

    "gallery.title":"Galerij",

    "about.title":"Over Mado",
    "about.lead":"Een modern thuis voor Levantijnse smaken en mediterrane comfort.",
    "about.block1Title":"Onze Roots",
    "about.block1Text":"Mado combineert Midden-Oosterse recepten met een strak, hedendaags gevoel.",
    "about.block2Title":"Onze Belofte",
    "about.block2Text":"Verse ingrediënten, aandachtige keuken en warme gastvrijheid.",

    "contact.title":"Neem contact op",
    "contact.address":"Adres",
    "contact.phone":"Telefoon",
    "contact.email":"E-mail",
    "contact.formTitle":"Stuur een bericht",

    "form.name":"Je naam",
    "form.email":"E-mail",
    "form.message":"Bericht",
    "form.send":"Versturen",

    "hours.title":"Openingstijden",

    "days.mon":"Maandag",
    "days.tue":"Dinsdag",
    "days.wed":"Woensdag",
    "days.thu":"Donderdag",
    "days.fri":"Vrijdag",
    "days.sat":"Zaterdag",
    "days.sun":"Zondag",

    "footer.blurb":"Midden-Oosten meets modern — eet hier of bestel online.",
    "footer.quickLinks":"Snelle links",
    "footer.follow":"Volg ons"
  }
};

/* ===== Apply language to all [data-i18n] ===== */
function applyLang(lang){
  const dict = i18n[lang] || i18n.en;
  $$('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    if(dict[key]) el.textContent = dict[key];
  });
  document.documentElement.lang = lang;
}

/* ===== Menu (off-canvas) ===== */
function setupMenu(){
  const menu = $('#sideMenu');
  const open = $('#openMenu');
  const close = $('#closeMenu');

  const closeMenu = ()=>{ menu.classList.remove('open'); menu.setAttribute('aria-hidden','true'); };
  const openMenu  = ()=>{ menu.classList.add('open'); menu.setAttribute('aria-hidden','false'); };

  open?.addEventListener('click', openMenu);
  close?.addEventListener('click', closeMenu);
  // Close when clicking outside
  document.addEventListener('click', (e)=>{
    if(!menu.classList.contains('open')) return;
    const inside = menu.contains(e.target) || open.contains(e.target);
    if(!inside) closeMenu();
  });
  // Escape key
  document.addEventListener('keydown', (e)=>{ if(e.key==='Escape') closeMenu(); });
}

/* ===== Dark mode toggle (persistent) ===== */
function setupDark(){
  const apply = ()=>{
    if(store.theme==='dark') document.body.classList.add('dark');
    else document.body.classList.remove('dark');
  };
  apply();
  const toggles = ['#darkToggle','#darkToggleTop'].map(id=>$(id)).filter(Boolean);
  toggles.forEach(btn=>btn.addEventListener('click', ()=>{
    store.theme = (store.theme==='dark'?'light':'dark');
    apply();
  }));
}

/* ===== Language switcher (persistent) ===== */
function setupLang(){
  applyLang(store.lang);
  $$('.lang-switch .pill').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      store.lang = btn.getAttribute('data-lang');
      applyLang(store.lang);
    });
  });
  // Also update UI texts that are outside data-i18n? (we use data-i18n everywhere visible)
}

/* ===== Opening hours: highlight today + “Open now” flag ===== */
function setupHours(){
  const list = $('#hoursList');
  const flag = $('#openFlag');
  if(!list || !flag) return;

  const today = new Date();
  const day = today.getDay(); // 0-6 (Sun=0)
  const li = list.querySelector(`li[data-day="${day}"]`);
  li?.classList.add('today');

  // Parse "HH:MM–HH:MM" in second span
  const range = li?.children?.[1]?.textContent || '';
  const m = range.match(/(\d{1,2}):(\d{2})\s*[\-–]\s*(\d{1,2}):(\d{2})/);
  if(m){
    const [ , sh, sm, eh, em ] = m.map(Number);
    const tNow = today.getHours()*60 + today.getMinutes();
    const start = sh*60 + sm;
    const end = eh*60 + em;
    const open = (end>start) ? (tNow>=start && tNow<=end) : (tNow>=start || tNow<=end); // handle past-midnight
    flag.textContent = open ? (i18n[store.lang]?.openNow || 'Open now') : (i18n[store.lang]?.closed || 'Closed');
    flag.classList.toggle('is-open', open);
  } else {
    flag.textContent = (i18n[store.lang]?.closed || 'Closed');
  }
}

/* Extend i18n minimal keys for open/closed text */
i18n.en.openNow = "Open now"; i18n.en.closed = "Closed";
i18n.nl.openNow = "Nu open";  i18n.nl.closed = "Gesloten";

/* ===== Reveal on scroll (subtle) ===== */
function setupReveal(){
  const io = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  },{threshold:.15});
  $$('.fade-in').forEach(el=>io.observe(el));
}

/* ===== Back to top ===== */
function setupBackToTop(){
  const btn = $('#toTop');
  if(!btn) return;
  window.addEventListener('scroll', ()=>{
    btn.classList.toggle('show', window.scrollY>500);
  });
  btn.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));
}

/* ===== Active nav highlight (based on data-page) ===== */
function markActiveNav(){
  const page = document.documentElement.getAttribute('data-page');
  $$('.menu-nav a').forEach(a=>{
    const href = a.getAttribute('href') || '';
    if(href.includes(page)) a.classList.add('active');
  });
}

/* ===== Init ===== */
document.addEventListener('DOMContentLoaded', ()=>{
  setupMenu();
  setupDark();
  setupLang();
  setupHours();
  setupReveal();
  setupBackToTop();
  markActiveNav();
});
