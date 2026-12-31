// Buổi học lấy từ đường dẫn: ?b=2, ?b=3; không ghi gì là buổi 1.
var BUOI = Number(new URLSearchParams(location.search).get('b')) || 1;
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
  data.buoi = BUOI;
  try {
    var r = await fetch(window.API, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify(data)});
    var kq = await r.json();
    // Máy chủ cũ không trả về buổi: không được hiện nhầm câu hỏi buổi 1.
    if (BUOI > 1 && kq.buoi !== BUOI) return {loi: kq.loi || 'Bài buổi này chưa mở: máy chủ chưa được cập nhật.'};
    return kq;
  } catch (e) { return {loi: 'Không kết nối được. Kiểm tra mạng rồi thử lại.', mang: true}; }
}
function mmss(s) { s = Math.max(0, s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
function store(k, v) {
  if (BUOI > 1 && k !== 'ten' && k !== 'may') k = 'b' + BUOI + '_' + k;   // mỗi buổi lưu riêng
  try { if (v === undefined) return localStorage.getItem('nckh_' + k); localStorage.setItem('nckh_' + k, v); } catch (e) { return null; }
}
