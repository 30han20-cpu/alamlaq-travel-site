(function () {
  var WA = '201509025388';
  var grid = document.getElementById('hotelGrid');
  var chipsBox = document.getElementById('cityChips');
  var search = document.getElementById('hotelSearch');
  var countrySel = document.getElementById('countrySelect');
  var countEl = document.getElementById('resultCount');
  var emptyEl = document.getElementById('emptyState');
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var countries = [];
  var hotels = [];
  var cityAr = {};
  var countryAr = {};
  var cityRank = {};
  var state = { country: 'eg', city: 'all', q: '' };

  function hue(key) {
    var h = 0;
    for (var i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) % 360;
    return h;
  }

  function waLink(h) {
    var place = [cityAr[h.city] || '', countryAr[h.country] || ''].filter(Boolean).join('، ');
    var text = 'السلام عليكم، عايز أعرف سعر الإقامة في فندق ' + h.ar + (place ? ' - ' + place : '');
    return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text);
  }

  function egyptCard(h) {
    var art = document.createElement('article');
    art.className = 'card hotel';

    var media = document.createElement('div');
    media.className = 'hotel-media';
    var img = document.createElement('img');
    img.src = '/' + h.img;
    img.alt = 'صورة فندق ' + h.ar + (cityAr[h.city] ? ' في ' + cityAr[h.city] : '');
    img.width = 1200; img.height = 800;
    img.loading = 'lazy'; img.decoding = 'async';
    media.appendChild(img);

    var body = document.createElement('div');
    body.className = 'hotel-body';
    var h3 = document.createElement('h3');
    h3.textContent = h.ar;
    var en = document.createElement('p');
    en.className = 'hotel-en';
    en.textContent = h.en;
    var place = document.createElement('p');
    place.className = 'hotel-place';
    place.textContent = cityAr[h.city] || '';

    body.appendChild(h3);
    body.appendChild(en);
    body.appendChild(place);

    if (h.price_from || h.price_to) {
      var price = document.createElement('p');
      price.className = 'hotel-price';
      var fmt = function (n) { return Number(n).toLocaleString('en-US'); };
      var from = h.price_from ? 'من ' + fmt(h.price_from) + ' جنيه' : '';
      var to = h.price_to ? ' لـ ' + fmt(h.price_to) + ' جنيه' : '';
      price.textContent = (from + to).trim() + (h.price_note ? ' ' : '');
      if (h.price_note) {
        var note = document.createElement('small');
        note.textContent = h.price_note;
        price.appendChild(note);
      }
      body.appendChild(price);
    }

    var cta = document.createElement('a');
    cta.className = 'btn btn-primary btn-sm hotel-cta';
    cta.href = '/?hotel=' + encodeURIComponent(h.ar) + '&city=' + encodeURIComponent(cityAr[h.city] || '') + '#request';
    cta.textContent = 'احجز الآن';
    body.appendChild(cta);

    art.appendChild(media);
    art.appendChild(body);
    return art;
  }

  function worldCard(h) {
    var art = document.createElement('article');
    art.className = 'card hotel hotel-world';
    art.style.setProperty('--hw-h', hue(h.country));

    var top = document.createElement('div');
    top.className = 'hw-top';
    var city = document.createElement('span');
    city.className = 'hw-city';
    city.textContent = cityAr[h.city] || '';
    var ctry = document.createElement('span');
    ctry.className = 'hw-country';
    ctry.textContent = countryAr[h.country] || '';
    top.appendChild(city);
    top.appendChild(ctry);

    var body = document.createElement('div');
    body.className = 'hotel-body';
    var h3 = document.createElement('h3');
    h3.textContent = h.ar;
    var en = document.createElement('p');
    en.className = 'hotel-en';
    en.textContent = h.en;
    var place = document.createElement('p');
    place.className = 'hotel-place';
    place.textContent = (cityAr[h.city] || '') + ' · ' + (countryAr[h.country] || '');

    var cta = document.createElement('a');
    cta.className = 'btn btn-primary btn-sm hotel-cta';
    cta.href = waLink(h);
    cta.target = '_blank';
    cta.rel = 'noopener';
    cta.textContent = 'اسأل عن السعر';

    body.appendChild(h3);
    body.appendChild(en);
    body.appendChild(place);
    body.appendChild(cta);

    art.appendChild(top);
    art.appendChild(body);
    return art;
  }

  function render() {
    var q = state.q.trim().toLowerCase();
    var list;
    if (q) {
      list = hotels.filter(function (h) {
        var hay = (h.ar + ' ' + h.en + ' ' + (cityAr[h.city] || '') + ' ' + (countryAr[h.country] || '')).toLowerCase();
        return hay.indexOf(q) !== -1;
      });
    } else {
      list = hotels.filter(function (h) {
        if (h.country !== state.country) return false;
        if (state.city !== 'all' && h.city !== state.city) return false;
        return true;
      });
    }
    var frag = document.createDocumentFragment();
    list.forEach(function (h) {
      frag.appendChild(h.country === 'eg' ? egyptCard(h) : worldCard(h));
    });
    grid.textContent = '';
    grid.appendChild(frag);
    emptyEl.hidden = list.length > 0;
    chipsBox.hidden = !!q;
    if (q) {
      countEl.textContent = list.length + ' نتيجة في كل الدول';
    } else if (state.city !== 'all') {
      countEl.textContent = list.length + ' فندق في ' + (cityAr[state.city] || '');
    } else {
      countEl.textContent = list.length + ' فندق في ' + (countryAr[state.country] || '');
    }
  }

  function chip(label, key, count) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'city-chip';
    b.setAttribute('aria-pressed', state.city === key ? 'true' : 'false');
    b.textContent = label;
    if (typeof count === 'number') {
      var s = document.createElement('span');
      s.className = 'chip-count';
      s.textContent = count;
      b.appendChild(s);
    }
    b.addEventListener('click', function () {
      state.city = key;
      Array.prototype.forEach.call(chipsBox.children, function (c) {
        c.setAttribute('aria-pressed', c === b ? 'true' : 'false');
      });
      render();
    });
    return b;
  }

  function renderChips() {
    var counts = {};
    hotels.forEach(function (h) { if (h.country === state.country) counts[h.city] = (counts[h.city] || 0) + 1; });
    var total = 0;
    for (var k in counts) total += counts[k];
    chipsBox.textContent = '';
    chipsBox.appendChild(chip('كل المدن', 'all', total));
    var list = (countries.filter(function (c) { return c.key === state.country; })[0] || {}).cities || [];
    list.forEach(function (c) {
      if (counts[c.key]) chipsBox.appendChild(chip(c.ar, c.key, counts[c.key]));
    });
  }

  function buildCountries(eg, world) {
    var out = [];
    if (eg && eg.cities) {
      out.push({ key: 'eg', ar: 'مصر', en: 'Egypt', cities: eg.cities.map(function (c) { return { key: c.key, ar: c.ar, en: c.en }; }) });
    }
    (world.countries || []).forEach(function (c) { out.push(c); });
    countries = out;
    countries.forEach(function (c) {
      countryAr[c.key] = c.ar;
      (c.cities || []).forEach(function (ci, i) {
        cityAr[ci.key] = ci.ar;
        if (cityRank[ci.key] === undefined) cityRank[ci.key] = i;
      });
    });

    var all = [];
    (eg && eg.hotels ? eg.hotels : []).forEach(function (h) {
      all.push({ id: h.id, ar: h.ar, en: h.en, city: h.city, country: 'eg', img: h.img, price_from: h.price_from, price_to: h.price_to, price_note: h.price_note });
    });
    (world.hotels || []).forEach(function (h) {
      all.push({ id: h.id, ar: h.ar, en: h.en, city: h.city, country: h.country });
    });
    all.sort(function (a, b) {
      var ca = countries.map(function (c) { return c.key; }).indexOf(a.country);
      var cb = countries.map(function (c) { return c.key; }).indexOf(b.country);
      if (ca !== cb) return ca - cb;
      var ra = cityRank[a.city] === undefined ? 99 : cityRank[a.city];
      var rb = cityRank[b.city] === undefined ? 99 : cityRank[b.city];
      if (ra !== rb) return ra - rb;
      return a.ar.localeCompare(b.ar, 'ar');
    });
    hotels = all;
  }

  function renderCountrySelect() {
    var counts = {};
    hotels.forEach(function (h) { counts[h.country] = (counts[h.country] || 0) + 1; });
    countrySel.textContent = '';
    countries.forEach(function (c) {
      if (!counts[c.key]) return;
      var o = document.createElement('option');
      o.value = c.key;
      o.textContent = c.ar + ' (' + counts[c.key] + ')';
      countrySel.appendChild(o);
    });
    countrySel.value = state.country;
  }

  function setCountry(key) {
    state.country = key;
    state.city = 'all';
    renderChips();
    render();
  }

  countrySel.addEventListener('change', function () {
    setCountry(countrySel.value);
  });

  search.addEventListener('input', function () {
    state.q = search.value;
    render();
  });

  var params = new URLSearchParams(location.search);
  var wantCountry = params.get('country');
  var wantCity = params.get('city');
  var wantQ = params.get('q');

  Promise.all([
    fetch('/data/hotels.json').then(function (r) { return r.json(); }).catch(function () { return { cities: [], hotels: [] }; }),
    fetch('/data/hotels-world.json').then(function (r) { return r.json(); }).catch(function () { return { countries: [], hotels: [] }; })
  ]).then(function (res) {
    buildCountries(res[0], res[1]);
    renderCountrySelect();
    if (wantCountry && countryAr[wantCountry]) state.country = wantCountry;
    if (wantQ) { state.q = wantQ; search.value = wantQ; }
    if (wantCity && !state.q) state.city = wantCity;
    countrySel.value = state.country;
    renderChips();
    render();
  }).catch(function () {
    countEl.textContent = 'مش قادرين نحمّل قائمة الفنادق. جرّب تحديث الصفحة.';
  });
})();
