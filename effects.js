/* ==========================================================================
   Hiệu ứng tương tác & Tìm nhanh — Website TS. Trịnh Công Sơn
   Gồm:
   1. Công tắc Tắt/Bật hiệu ứng (lưu localStorage, tôn trọng prefers-reduced-motion)
   2. Nền Canvas 2D mạng lưới hình học Toán học ở Hero (tương thích Sáng/Tối)
   3. Nút Lên đầu trang có vòng sáng pulse
   4. Hộp Tìm nhanh toàn trang (Ctrl K / Cmd K) hỗ trợ tiếng Việt không dấu
   ========================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotionMQ = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");

  function isDarkTheme() {
    var attr = root.getAttribute("data-theme");
    if (attr === "dark") return true;
    if (attr === "light") return false;
    return !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  }

  function isFxEnabled() {
    var attr = root.getAttribute("data-fx");
    if (attr === "off") return false;
    if (attr === "on") return true;
    return !(reduceMotionMQ && reduceMotionMQ.matches);
  }

  /* ------------------------------------------------------------------------
     1. Công tắc Tắt / Bật hiệu ứng ở chân trang
     ------------------------------------------------------------------------ */
  var fxToggleBtn = document.getElementById("fx-toggle");
  var heroCanvasCtrl = null;

  function syncFxUI() {
    var on = isFxEnabled();
    root.setAttribute("data-fx", on ? "on" : "off");
    if (fxToggleBtn) {
      fxToggleBtn.setAttribute("aria-pressed", on ? "true" : "false");
      var label = fxToggleBtn.querySelector(".fx-label");
      if (label) label.textContent = on ? "Tắt hiệu ứng" : "Bật hiệu ứng";
    }
    if (heroCanvasCtrl) {
      if (on) heroCanvasCtrl.start();
      else heroCanvasCtrl.stop();
    }
  }

  if (fxToggleBtn) {
    fxToggleBtn.addEventListener("click", function () {
      var next = isFxEnabled() ? "off" : "on";
      root.setAttribute("data-fx", next);
      try { localStorage.setItem("tcs-fx", next); } catch (e) {}
      syncFxUI();
    });
  }

  /* ------------------------------------------------------------------------
     2. Nền Canvas 2D — Mạng lưới điểm hình học & ký hiệu Toán học (Hero)
     ------------------------------------------------------------------------ */
  function initHeroCanvas() {
    var canvas = document.getElementById("hero-canvas");
    if (!canvas || !canvas.getContext) return null;
    var ctx = canvas.getContext("2d");
    var hero = canvas.parentElement;
    var rafId = null;
    var inView = true;
    var width = 0, height = 0, dpr = 1;
    var nodes = [];
    var mouse = { x: -9999, y: -9999, active: false };
    var SYMBOLS = ["∑", "π", "∫", "Δ", "∞", "∀", "√", "λ"];

    function resize() {
      if (!hero) return;
      var rect = hero.getBoundingClientRect();
      width = Math.max(300, Math.floor(rect.width));
      height = Math.max(240, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      var targetCount = width < 640 ? 18 : width < 960 ? 28 : 40;
      if (nodes.length !== targetCount) {
        nodes = [];
        for (var i = 0; i < targetCount; i++) {
          nodes.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.36,
            vy: (Math.random() - 0.5) * 0.36,
            r: 1.5 + Math.random() * 1.8,
            sym: i % 5 === 0 ? SYMBOLS[i % SYMBOLS.length] : ""
          });
        }
      }
    }

    function palette() {
      if (isDarkTheme()) {
        return {
          dot: "rgba(255, 199, 102, 0.56)",
          line: [255, 199, 102],
          lineMax: 0.26,
          lineW: 0.95,
          mouseLine: [255, 140, 82],
          mouseMax: 0.42,
          sym: "rgba(255, 214, 140, 0.25)"
        };
      }
      return {
        dot: "rgba(162, 71, 43, 0.62)",
        line: [162, 71, 43],
        lineMax: 0.34,
        lineW: 1.15,
        mouseLine: [130, 53, 30],
        mouseMax: 0.54,
        sym: "rgba(130, 53, 30, 0.34)"
      };
    }

    function draw() {
      if (!isFxEnabled() || !inView || document.hidden) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      var pal = palette();
      var maxDist = width < 640 ? 105 : 138;
      var maxDistSq = maxDist * maxDist;

      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -10) n.x = width + 10;
        if (n.x > width + 10) n.x = -10;
        if (n.y < -10) n.y = height + 10;
        if (n.y > height + 10) n.y = -10;
      }

      // Nối dây mảnh giữa các nút gần nhau
      ctx.lineWidth = pal.lineW;
      for (var a = 0; a < nodes.length; a++) {
        var na = nodes[a];
        for (var b = a + 1; b < nodes.length; b++) {
          var nb = nodes[b];
          var dx = na.x - nb.x;
          var dy = na.y - nb.y;
          var d2 = dx * dx + dy * dy;
          if (d2 < maxDistSq) {
            var alpha = (1 - Math.sqrt(d2) / maxDist) * pal.lineMax;
            ctx.strokeStyle = "rgba(" + pal.line[0] + "," + pal.line[1] + "," + pal.line[2] + "," + alpha.toFixed(3) + ")";
            ctx.beginPath();
            ctx.moveTo(na.x, na.y);
            ctx.lineTo(nb.x, nb.y);
            ctx.stroke();
          }
        }
        // Kết nối nhẹ về phía chuột trên máy tính
        if (mouse.active) {
          var mdx = na.x - mouse.x;
          var mdy = na.y - mouse.y;
          var md2 = mdx * mdx + mdy * mdy;
          if (md2 < 25600) {
            var ma = (1 - Math.sqrt(md2) / 160) * pal.mouseMax;
            ctx.strokeStyle = "rgba(" + pal.mouseLine[0] + "," + pal.mouseLine[1] + "," + pal.mouseLine[2] + "," + ma.toFixed(3) + ")";
            ctx.beginPath();
            ctx.moveTo(na.x, na.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      // Vẽ điểm nút và ký hiệu Toán học mờ
      ctx.font = '600 13px Cambria, "Noto Serif", Georgia, serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (var k = 0; k < nodes.length; k++) {
        var nk = nodes[k];
        if (nk.sym) {
          ctx.fillStyle = pal.sym;
          ctx.fillText(nk.sym, nk.x, nk.y);
        } else {
          ctx.fillStyle = pal.dot;
          ctx.beginPath();
          ctx.arc(nk.x, nk.y, nk.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(draw);
    }

    function start() {
      if (!isFxEnabled() || rafId !== null) return;
      resize();
      rafId = window.requestAnimationFrame(draw);
    }

    function stop() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      ctx.clearRect(0, 0, width, height);
    }

    if (hero) {
      hero.addEventListener("mousemove", function (ev) {
        var r = hero.getBoundingClientRect();
        mouse.x = ev.clientX - r.left;
        mouse.y = ev.clientY - r.top;
        mouse.active = true;
      });
      hero.addEventListener("mouseleave", function () {
        mouse.active = false;
      });
    }

    if ("IntersectionObserver" in window && hero) {
      var obs = new IntersectionObserver(function (entries) {
        inView = entries[0] && entries[0].isIntersecting;
        if (inView && isFxEnabled()) start();
        else if (!inView && rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      }, { threshold: 0.05 });
      obs.observe(hero);
    }

    var resizeTimer = null;
    window.addEventListener("resize", function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 150);
    });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else if (inView && isFxEnabled()) {
        start();
      }
    });

    resize();
    return { start: start, stop: stop };
  }

  heroCanvasCtrl = initHeroCanvas();
  syncFxUI();

  /* ------------------------------------------------------------------------
     3. Nút Lên đầu trang (.btt-btn)
     ------------------------------------------------------------------------ */
  var bttBtn = document.getElementById("btt-btn");
  if (bttBtn) {
    var ticking = false;
    function updateBtt() {
      ticking = false;
      var y = window.scrollY || document.documentElement.scrollTop || 0;
      if (y > 280) bttBtn.classList.add("is-visible");
      else bttBtn.classList.remove("is-visible");
    }
    window.addEventListener("scroll", function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateBtt);
      }
    }, { passive: true });
    bttBtn.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: isFxEnabled() ? "smooth" : "auto"
      });
    });
    updateBtt();
  }

  /* ------------------------------------------------------------------------
     4. Hộp Tìm nhanh toàn trang (Ctrl K / Cmd K — Command Palette)
     ------------------------------------------------------------------------ */
  var modal = document.getElementById("cmd-palette");
  var input = document.getElementById("cmd-input");
  var listEl = document.getElementById("cmd-results");
  var countEl = document.getElementById("cmd-count");
  var openBtn = document.getElementById("open-search");
  var closeBtn = document.getElementById("cmd-close");

  if (modal && input && listEl) {
    var rawItems = Array.isArray(window.TCS_SEARCH_INDEX) ? window.TCS_SEARCH_INDEX : [];
    var activeIdx = 0;
    var currentMatches = [];
    var lastFocused = null;

    function normVN(str) {
      return String(str || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/\s+/g, " ")
        .trim();
    }

    var indexed = rawItems.map(function (it) {
      return {
        item: it,
        hay: normVN((it.t || "") + " " + (it.s || "") + " " + (it.g || "") + " " + (it.k || ""))
      };
    });

    function escHtml(s) {
      return String(s || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function renderResults(q) {
      var nq = normVN(q);
      if (!nq) {
        // Hiện gợi ý mặc định: các trang chính + vài mục mới nhất
        currentMatches = indexed.slice(0, 10).map(function (x) { return x.item; });
      } else {
        var words = nq.split(" ").filter(Boolean);
        currentMatches = [];
        for (var i = 0; i < indexed.length; i++) {
          var hay = indexed[i].hay;
          var ok = true;
          for (var w = 0; w < words.length; w++) {
            if (hay.indexOf(words[w]) === -1) {
              ok = false;
              break;
            }
          }
          if (ok) {
            currentMatches.push(indexed[i].item);
            if (currentMatches.length >= 24) break;
          }
        }
      }

      activeIdx = 0;
      if (countEl) {
        countEl.textContent = nq
          ? ("Tìm thấy " + currentMatches.length + " kết quả")
          : ("Gợi ý nhanh · " + indexed.length + " mục trên trang");
      }

      if (!currentMatches.length) {
        listEl.innerHTML = '<li class="cmd-empty">Không tìm thấy mục phù hợp với “' + escHtml(q) + '”. Thử từ khoá ngắn hơn (ví dụ: Toán 9, AI, TPACK, giáo trình…).</li>';
        return;
      }

      var html = "";
      for (var j = 0; j < currentMatches.length; j++) {
        var m = currentMatches[j];
        var ext = m.ext ? ' target="_blank" rel="noopener"' : "";
        html +=
          '<li class="cmd-item' + (j === 0 ? " is-active" : "") + '" data-idx="' + j + '">' +
          '  <a href="' + escHtml(m.u) + '"' + ext + '>' +
          '    <span class="cmd-tag">' + escHtml(m.g) + '</span>' +
          '    <span class="cmd-main">' +
          '      <span class="cmd-title">' + escHtml(m.t) + '</span>' +
          (m.s ? '<span class="cmd-sub">' + escHtml(m.s) + '</span>' : "") +
          '    </span>' +
          '    <span class="cmd-enter" aria-hidden="true">↵</span>' +
          '  </a>' +
          '</li>';
      }
      listEl.innerHTML = html;
    }

    function setActive(nextIdx) {
      if (!currentMatches.length) return;
      activeIdx = (nextIdx + currentMatches.length) % currentMatches.length;
      var lis = listEl.querySelectorAll(".cmd-item");
      for (var i = 0; i < lis.length; i++) {
        if (i === activeIdx) {
          lis[i].classList.add("is-active");
          lis[i].scrollIntoView({ block: "nearest" });
        } else {
          lis[i].classList.remove("is-active");
        }
      }
    }

    function openModal() {
      lastFocused = document.activeElement;
      modal.hidden = false;
      requestAnimationFrame(function () {
        modal.classList.add("is-open");
      });
      document.body.style.overflow = "hidden";
      input.value = "";
      renderResults("");
      input.focus();
    }

    function closeModal() {
      modal.classList.remove("is-open");
      document.body.style.overflow = "";
      window.setTimeout(function () {
        if (!modal.classList.contains("is-open")) modal.hidden = true;
      }, 160);
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    if (openBtn) openBtn.addEventListener("click", openModal);
    if (closeBtn) closeBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", function (ev) {
      if (ev.target === modal) closeModal();
    });

    input.addEventListener("input", function () {
      renderResults(input.value);
    });

    input.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowDown") {
        ev.preventDefault();
        setActive(activeIdx + 1);
      } else if (ev.key === "ArrowUp") {
        ev.preventDefault();
        setActive(activeIdx - 1);
      } else if (ev.key === "Enter") {
        var activeLink = listEl.querySelector(".cmd-item.is-active a");
        if (activeLink) {
          ev.preventDefault();
          activeLink.click();
          closeModal();
        }
      } else if (ev.key === "Escape") {
        ev.preventDefault();
        closeModal();
      }
    });

    listEl.addEventListener("mousemove", function (ev) {
      var li = ev.target.closest(".cmd-item");
      if (li && li.dataset.idx) {
        var idx = parseInt(li.dataset.idx, 10);
        if (!isNaN(idx) && idx !== activeIdx) setActive(idx);
      }
    });

    document.addEventListener("keydown", function (ev) {
      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "k") {
        ev.preventDefault();
        if (modal.hidden) openModal();
        else closeModal();
      } else if (ev.key === "Escape" && !modal.hidden) {
        ev.preventDefault();
        closeModal();
      }
    });
  }
})();
