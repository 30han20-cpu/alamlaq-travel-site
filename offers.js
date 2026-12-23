/* العملاق ترافيل — عروض وآخر الأخبار (بتتقرأ من قاعدة البيانات) */
(function () {
  'use strict';
  var SUPABASE_URL = 'https://rdayrbnpeoariyogdynz.supabase.co';
  var SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJkYXlyYm5wZW9hcml5b2dkeW56Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc0OTk4NDksImV4cCI6MjExMzA3NTg0OX0.l9iX2MdjEUNN8ckff1oxCL1tFGKJ8CJq5DQUNNX4F7U';

  var section = document.getElementById('offers');
  var grid = document.getElementById('offersGrid');
  if (!section || !grid) return;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function card(o) {
    var img = o.image_url
      ? '<div class="offer-media"><img src="' + esc(o.image_url) + '" alt="' + esc(o.title) + '" loading="lazy" decoding="async"></div>'
      : '';
    var cta = o.link_url
      ? '<a class="offer-cta" href="' + esc(o.link_url) + '">اعرف التفاصيل ←</a>'
      : '';
    return '<article class="offer-card">' + img +
      '<div class="offer-body"><h3>' + esc(o.title) + '</h3>' +
      (o.body ? '<p>' + esc(o.body).replace(/\n/g, '<br>') + '</p>' : '') + cta + '</div></article>';
  }

  fetch(SUPABASE_URL + '/rest/v1/offers?select=id,title,body,image_url,link_url,created_at&visible=eq.true&order=created_at.desc&limit=9', {
    headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY }
  }).then(function (r) {
    if (!r.ok) throw new Error('http ' + r.status);
    return r.json();
  }).then(function (rows) {
    if (!Array.isArray(rows) || !rows.length) { section.hidden = true; return; }
    grid.innerHTML = rows.map(card).join('');
    section.hidden = false;
  }).catch(function () { section.hidden = true; });
})();
