(() => {
  'use strict';

  // Restaurant WhatsApp number (international format, no + or spaces)
  const WHATSAPP_NUMBER = '212694136313';

  const T = {
    fr: {
      nav_menu: 'Menu', nav_hours: 'Horaires', nav_find: 'Nous trouver', nav_book: 'Réserver',
      hero_title: 'Une table ouverte sur la médina',
      hero_lead: 'Tajines mijotés lentement, pain cuit au four de quartier et thé à la menthe versé de haut. Chez nous, on prend le temps.',
      cta_book: 'Réserver une table', cta_menu: 'Voir le menu',
      slot_hint: 'Place ta photo ici (1200×1500)', slot_hint_land: 'Place ta photo ici (1200×900)',
      menu_title: 'Le menu', menu_sub: 'Cuisine de famille, préparée chaque matin.',
      cat_starters: 'Entrées', cat_tagines: 'Tajines', cat_desserts: 'Desserts',
      hours_title: 'Horaires',
      find_title: 'Nous trouver', find_addr: '12 derb Zitoun, médina, Marrakech (adresse fictive)',
      find_note: 'À deux minutes à pied de la place, ruelle avec la porte verte.',
      book_title: 'Réserver par WhatsApp (démo)', book_sub: 'Remplis le formulaire, WhatsApp s\'ouvre avec ton message prêt à envoyer.',
      f_name: 'Nom', f_date: 'Date', f_time: 'Heure', f_guests: 'Personnes', f_note: 'Précisions (optionnel)',
      f_send: 'Me contacter sur WhatsApp',
      notice: 'Démo : projet de démonstration pour un restaurant fictif. Rien n\'est réservé, rien n\'est envoyé, et ce que tu saisis reste dans ton navigateur.',
      book_demo: 'Démo : ce numéro est celui de l\'auteur du site, pas d\'un restaurant. Le bouton sert à demander ce genre de site.',
      concept: 'Concept project : restaurant fictif créé pour un portfolio.',
      days: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'],
      open_now: 'Ouvert maintenant, jusqu\'à ', closed_now: 'Fermé, ouvre ', closed_today: 'Fermé aujourd\'hui', tomorrow: 'demain à ', today_at: 'aujourd\'hui à ',
      closed_label: 'Fermé',
      err_required: 'Remplis le nom, la date et l\'heure pour continuer.',
      err_past: 'Choisis une date à partir d\'aujourd\'hui.',
      err_closed: 'Le restaurant est fermé ce jour-là. Choisis une autre date.',
      wa_text: (d) => `Bonjour, je viens de tester la démo Dar Zitoun. Message de test, aucune réservation réelle.\nNom : ${d.name}\nDate : ${d.date}\nHeure : ${d.time}\nPersonnes : ${d.guests}${d.note ? '\nPrécisions : ' + d.note : ''}`
    },
    en: {
      nav_menu: 'Menu', nav_hours: 'Hours', nav_find: 'Find us', nav_book: 'Book',
      hero_title: 'A table open to the medina',
      hero_lead: 'Slow-cooked tagines, bread from the neighbourhood oven and mint tea poured from a height. Here, nobody rushes.',
      cta_book: 'Book a table', cta_menu: 'See the menu',
      slot_hint: 'Drop your photo here (1200×1500)', slot_hint_land: 'Drop your photo here (1200×900)',
      menu_title: 'The menu', menu_sub: 'Family cooking, prepared fresh every morning.',
      cat_starters: 'Starters', cat_tagines: 'Tagines', cat_desserts: 'Desserts',
      hours_title: 'Opening hours',
      find_title: 'Find us', find_addr: '12 Derb Zitoun, medina, Marrakech (fictional address)',
      find_note: 'Two minutes on foot from the square, down the alley with the green door.',
      book_title: 'Book on WhatsApp (demo)', book_sub: 'Fill in the form and WhatsApp opens with your message ready to send.',
      f_name: 'Name', f_date: 'Date', f_time: 'Time', f_guests: 'Guests', f_note: 'Notes (optional)',
      f_send: 'Message me on WhatsApp',
      notice: 'Demo: this is a demonstration project for a fictional restaurant. Nothing is booked, nothing is sent, and what you type stays in your browser.',
      book_demo: 'Demo: this number belongs to the person who built the site, not to a restaurant. The button is for asking about this kind of site.',
      concept: 'Concept project: a fictional restaurant made for a portfolio.',
      days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      open_now: 'Open now, until ', closed_now: 'Closed, opens ', closed_today: 'Closed today', tomorrow: 'tomorrow at ', today_at: 'today at ',
      closed_label: 'Closed',
      err_required: 'Fill in your name, the date and the time to continue.',
      err_past: 'Pick a date from today onwards.',
      err_closed: 'We are closed that day. Pick another date.',
      wa_text: (d) => `Hello, I just tried the Dar Zitoun demo. Test message, no real booking.\nName: ${d.name}\nDate: ${d.date}\nTime: ${d.time}\nGuests: ${d.guests}${d.note ? '\nNotes: ' + d.note : ''}`
    },
    ar: {
      nav_menu: 'القائمة', nav_hours: 'أوقات العمل', nav_find: 'العنوان', nav_book: 'احجز',
      hero_title: 'مائدة مفتوحة على المدينة العتيقة',
      hero_lead: 'طواجن على نار هادئة، خبز من فرن الحي، وأتاي بالنعناع يُصب من بعيد. عندنا، كل شيء بالتأني.',
      cta_book: 'احجز طاولة', cta_menu: 'شوف القائمة',
      slot_hint: ' (1200×1500)', slot_hint_land: ' (1200×900)',
      menu_title: 'القائمة', menu_sub: 'أكل البيت، كيتحضر كل صباح.',
      cat_starters: 'المقبلات', cat_tagines: 'الطواجن', cat_desserts: 'الحلويات',
      hours_title: 'أوقات العمل',
      find_title: 'كيف توصل لينا', find_addr: '12 درب الزيتون، المدينة العتيقة، مراكش (عنوان وهمي)',
      find_note: 'على بعد دقيقتين مشي من الساحة، في الزنقة اللي فيها الباب الأخضر.',
      book_title: 'احجز عبر واتساب (تجريبي)', book_sub: 'عمّر الاستمارة وواتساب غادي يتحل بالرسالة واجدة للإرسال.',
      f_name: 'الاسم', f_date: 'التاريخ', f_time: 'الساعة', f_guests: 'عدد الأشخاص', f_note: 'ملاحظات (اختياري)',
      f_send: 'تواصل معي على واتساب',
      notice: 'تجريبي: مشروع عرض لمطعم وهمي. لا حجز ولا إرسال، وما تكتبه يبقى في متصفحك.',
      book_demo: 'تجريبي: هذا الرقم يعود لصاحب الموقع وليس لمطعم. الزر للاستفسار عن هذا النوع من المواقع.',
      concept: 'مشروع تصوري: مطعم وهمي تم إنشاؤه لأجل البورتفوليو.',
      days: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
      open_now: 'مفتوح دابا، حتى ', closed_now: 'مغلق، كيحل ', closed_today: 'مغلق اليوم', tomorrow: 'غدا على ', today_at: 'اليوم على ',
      closed_label: 'مغلق',
      err_required: 'عمّر الاسم والتاريخ والساعة باش تكمل.',
      err_past: 'اختار تاريخ من اليوم فما فوق.',
      err_closed: 'المطعم مغلق فهاد النهار. اختار تاريخ آخر.',
      wa_text: (d) => `السلام، جربت للتو عرض دار الزيتون التجريبي. رسالة اختبار، بلا حجز حقيقي.\nالاسم: ${d.name}\nالتاريخ: ${d.date}\nالساعة: ${d.time}\nعدد الأشخاص: ${d.guests}${d.note ? '\nملاحظات: ' + d.note : ''}`
    }
  };

  const MENU = {
    starters: [
      { fr: ['Zaalouk', 'Aubergines fumées, tomate, ail, cumin.'], en: ['Zaalouk', 'Smoked aubergine, tomato, garlic, cumin.'], ar: ['زعلوك', 'باذنجان مشوي بالطماطم والثوم والكمون.'], price: 35 },
      { fr: ['Briouates au fromage', 'Feuilles croustillantes, fromage frais, menthe.'], en: ['Cheese briouates', 'Crisp pastry, fresh cheese, mint.'], ar: ['بريوات بالجبن', 'عجينة مقرمشة بالجبن الطري والنعناع.'], price: 40 },
      { fr: ['Harira', 'Soupe de tomate, pois chiches, lentilles, dattes à côté.'], en: ['Harira', 'Tomato soup with chickpeas and lentils, dates on the side.'], ar: ['الحريرة', 'شوربة بالطماطم والحمص والعدس مع التمر.'], price: 30 },
      { fr: ['Salade marocaine', 'Tomate, concombre, oignon, persil, citron.'], en: ['Moroccan salad', 'Tomato, cucumber, onion, parsley, lemon.'], ar: ['السلطة المغربية', 'طماطم وخيار وبصل ومعدنوس وليمون.'], price: 28 }
    ],
    tagines: [
      { fr: ['Tajine d\'agneau aux pruneaux', 'Épaule d\'agneau, pruneaux, amandes, sésame.'], en: ['Lamb and prune tagine', 'Lamb shoulder, prunes, almonds, sesame.'], ar: ['طاجين اللحم بالبرقوق', 'كتف الغنم بالبرقوق واللوز والجلجلان.'], price: 120 },
      { fr: ['Tajine de poulet aux olives', 'Poulet fermier, citron confit, olives vertes.'], en: ['Chicken, olive and lemon tagine', 'Free-range chicken, preserved lemon, green olives.'], ar: ['طاجين الدجاج بالزيتون', 'دجاج بلدي بالحامض المصير والزيتون الأخضر.'], price: 95 },
      { fr: ['Tajine de légumes', 'Carottes, courgettes, navets, pois chiches.'], en: ['Vegetable tagine', 'Carrots, courgettes, turnips, chickpeas.'], ar: ['طاجين الخضر', 'جزر وكوسة ولفت وحمص.'], price: 80 },
      { fr: ['Couscous du vendredi', 'Semoule fine, sept légumes, viande au choix.'], en: ['Friday couscous', 'Fine semolina, seven vegetables, choice of meat.'], ar: ['كسكس الجمعة', 'سميد رقيق بسبع خضر ولحم حسب الاختيار.'], price: 110 }
    ],
    desserts: [
      { fr: ['Pastilla au lait', 'Feuilletée, crème, amandes, cannelle.'], en: ['Milk pastilla', 'Flaky pastry, cream, almonds, cinnamon.'], ar: ['بسطيلة بالحليب', 'ورقة رقيقة بالكريمة واللوز والقرفة.'], price: 45 },
      { fr: ['Oranges à la cannelle', 'Tranches fines, eau de fleur d\'oranger.'], en: ['Cinnamon oranges', 'Thin slices, orange blossom water.'], ar: ['البرتقال بالقرفة', 'شرائح رقيقة بماء الزهر.'], price: 30 },
      { fr: ['Thé à la menthe', 'Théière pour deux, servi avec des cornes de gazelle.'], en: ['Mint tea', 'Pot for two, served with gazelle horns.'], ar: ['أتاي بالنعناع', 'براد لشخصين مع كعب غزال.'], price: 25 }
    ]
  };

  // 0 = Sunday ... 6 = Saturday. null = closed
  const HOURS = [[12, 22], [12, 23], [12, 23], [12, 23], [12, 23], [12, 24], [12, 24]];
  HOURS[1] = null; // closed on Mondays (concept)

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const pad = (n) => String(n).padStart(2, '0');
  const fmtHour = (h) => `${pad(h % 24)}:00`;

  let lang = 'fr';
  let cat = 'starters';

  try { lang = localStorage.getItem('dz-lang') || (navigator.language || 'fr').slice(0, 2); } catch (e) {}
  if (!T[lang]) lang = 'fr';

  function renderMenu() {
    const list = $('#panel');
    list.innerHTML = MENU[cat].map((it) => {
      const [name, desc] = it[lang];
      return `<li class="menu-item"><h3>${name}</h3><span class="price">${it.price} MAD</span><p>${desc}</p></li>`;
    }).join('');
    $('#panel').setAttribute('aria-labelledby', 'tab-' + cat);
  }

  function renderHours() {
    const t = T[lang];
    const today = new Date().getDay();
    const order = [1, 2, 3, 4, 5, 6, 0];
    $('#hours-table tbody').innerHTML = order.map((d) => {
      const h = HOURS[d];
      const val = h ? `${fmtHour(h[0])} – ${fmtHour(h[1])}` : t.closed_label;
      return `<tr class="${d === today ? 'today' : ''}"><td>${t.days[d]}</td><td>${val}</td></tr>`;
    }).join('');
    renderStatus();
  }

  function renderStatus() {
    const t = T[lang];
    const now = new Date();
    const d = now.getDay();
    const h = now.getHours() + now.getMinutes() / 60;
    const el = $('#open-status');
    const today = HOURS[d];
    el.className = 'status';
    if (today && h >= today[0] && h < today[1]) {
      el.textContent = t.open_now + fmtHour(today[1]);
      el.classList.add('open');
      return;
    }
    el.classList.add('closed');
    if (today && h < today[0]) { el.textContent = t.closed_now + t.today_at + fmtHour(today[0]); return; }
    for (let i = 1; i <= 7; i++) {
      const nd = (d + i) % 7;
      if (HOURS[nd]) {
        el.textContent = t.closed_now + (i === 1 ? t.tomorrow : t.days[nd] + ' ') + fmtHour(HOURS[nd][0]);
        return;
      }
    }
    el.textContent = t.closed_today;
  }

  function renderTimes() {
    const sel = $('select[name="time"]');
    const prev = sel.value;
    const slots = [];
    for (let m = 12 * 60; m <= 21 * 60 + 30; m += 30) slots.push(`${pad(Math.floor(m / 60))}:${pad(m % 60)}`);
    sel.innerHTML = slots.map((s) => `<option value="${s}">${s}</option>`).join('');
    if (prev && slots.includes(prev)) sel.value = prev; else sel.value = '20:00';
  }

  function applyLang(next) {
    lang = next;
    const t = T[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $$('[data-i18n]').forEach((el) => { if (typeof t[el.dataset.i18n] === 'string') el.textContent = t[el.dataset.i18n]; });
    $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    document.title = 'Dar Zitoun | Restaurant marocain à Marrakech (concept)';
    try { localStorage.setItem('dz-lang', lang); } catch (e) {}
    renderMenu();
    renderHours();
    $('#form-error').hidden = true;
  }

  // language switch
  $$('.lang button').forEach((b) => b.addEventListener('click', () => applyLang(b.dataset.lang)));

  // menu tabs (arrow keys supported)
  const tabs = $$('.tabs [role="tab"]');
  function selectTab(btn) {
    tabs.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
    cat = btn.dataset.cat;
    renderMenu();
  }
  tabs.forEach((b, i) => {
    b.addEventListener('click', () => selectTab(b));
    b.addEventListener('keydown', (e) => {
      const rtl = document.documentElement.dir === 'rtl';
      const next = (e.key === 'ArrowRight') !== rtl ? 1 : -1;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const target = tabs[(i + next + tabs.length) % tabs.length];
        target.focus();
        selectTab(target);
      }
    });
  });

  // booking form
  const form = $('#book-form');
  const dateInput = $('input[name="date"]', form);
  const todayISO = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  dateInput.min = todayISO;
  dateInput.value = todayISO;
  renderTimes();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const t = T[lang];
    const data = Object.fromEntries(new FormData(form));
    const err = $('#form-error');
    $$('[aria-invalid]', form).forEach((el) => el.removeAttribute('aria-invalid'));

    let msg = '';
    if (!data.name.trim() || !data.date || !data.time) {
      msg = t.err_required;
      ['name', 'date', 'time'].forEach((n) => { if (!String(data[n]).trim()) form.elements[n].setAttribute('aria-invalid', 'true'); });
    } else if (data.date < todayISO) {
      msg = t.err_past;
      dateInput.setAttribute('aria-invalid', 'true');
    } else if (!HOURS[new Date(data.date + 'T12:00:00').getDay()]) {
      msg = t.err_closed;
      dateInput.setAttribute('aria-invalid', 'true');
    }
    if (msg) { err.textContent = msg; err.hidden = false; return; }
    err.hidden = true;

    const text = t.wa_text({ name: data.name.trim(), date: data.date, time: data.time, guests: data.guests, note: (data.note || '').trim() });
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });

  applyLang(lang);
  setInterval(renderStatus, 60000);
})();

