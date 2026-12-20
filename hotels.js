(function () {
  var WA = '201509025388';
  var grid = document.getElementById('hotelGrid');
  var chipsBox = document.getElementById('cityChips');
  var search = document.getElementById('hotelSearch');
  var countEl = document.getElementById('resultCount');
  var emptyEl = document.getElementById('emptyState');
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var hotels = [], cities = [], cityAr = {}, state = { city: 'all', q: '' };

  function waLink(h) {
    var place = cityAr[h.city] || '';
    var text = 'السلام عليكم، عايز أعرف سعر الإقامة في فندق ' + h.ar + (place ? ' - ' + place : '');
    return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text);
  }

  function card(h) {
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

  function render() {
    var q = state.q.trim().toLowerCase();
    var list = hotels.filter(function (h) {
      if (state.city !== 'all' && h.city !== state.city) return false;
      if (!q) return true;
      return (h.ar + ' ' + h.en).toLowerCase().indexOf(q) !== -1;
    });
    var frag = document.createDocumentFragment();
    list.forEach(function (h) { frag.appendChild(card(h)); });
    grid.textContent = '';
    grid.appendChild(frag);
    emptyEl.hidden = list.length > 0;
    countEl.textContent = list.length + ' فندق' + (state.city !== 'all' ? ' في ' + cityAr[state.city] : '');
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
    hotels.forEach(function (h) { counts[h.city] = (counts[h.city] || 0) + 1; });
    chipsBox.textContent = '';
    chipsBox.appendChild(chip('كل المدن', 'all', hotels.length));
    cities.forEach(function (c) {
      if (counts[c.key]) chipsBox.appendChild(chip(c.ar, c.key, counts[c.key]));
    });
  }

  search.addEventListener('input', function () {
    state.q = search.value;
    render();
  });

  fetch('/data/hotels.json')
    .then(function (r) { return r.json(); })
    .then(function (data) {
      hotels = data.hotels || [];
      cities = data.cities || [];
      cities.forEach(function (c) { cityAr[c.key] = c.ar; });
      var order = {};
      cities.forEach(function (c, i) { order[c.key] = i; });
      function rank(k) { return order[k] === undefined ? 99 : order[k]; }
      hotels.sort(function (a, b) {
        var d = rank(a.city) - rank(b.city);
        if (d) return d;
        return a.ar.localeCompare(b.ar, 'ar');
      });
      renderChips();
      render();
    })
    .catch(function () {
      countEl.textContent = 'مش قادرين نحمّل قائمة الفنادق. جرّب تحديث الصفحة.';
    });
})();
