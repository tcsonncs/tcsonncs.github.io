function $(id) { return document.getElementById(id); }
function el(tag, attrs, kids) {
  var e = document.createElement(tag);
  for (var k in attrs || {}) {
    if (k.slice(0, 2) === 'on') e[k] = attrs[k]; else if (k === 'text') e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]);
  }
  (kids || []).forEach(function (c) { if (c) e.append(c); });
  return e;
}
async function api(data) {
  if (!window.API) return {loi: 'Trang chưa được nối với máy chủ (config.js còn trống).'};
  try {
    var r = await fetch(window.API, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify(data)});
    return await r.json();
  } catch (e) { return {loi: 'Không kết nối được. Kiểm tra mạng rồi thử lại.', mang: true}; }
}
function mmss(s) { s = Math.max(0, s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
function store(k, v) {
  try { if (v === undefined) return localStorage.getItem('tc1_' + k); localStorage.setItem('tc1_' + k, v); } catch (e) { return null; }
}
