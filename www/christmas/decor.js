// Trang trí Giáng Sinh thuần CSS/SVG (không đổi ID, class hay hành vi của app)
(function () {
  const SNOW = 'xmas-snow';

  function ensureSnow() {
    if (!document.body || document.querySelector("." + SNOW)) return;
    const d = document.createElement("div");
    d.className = SNOW;
    d.setAttribute("aria-hidden", "true");
    document.body.appendChild(d);
  }

  function decorateHero(hero) {
    if (hero.querySelector(".xmas-hero-art")) return;
    const art = document.createElement("div");
    art.className = "xmas-hero-art";
    art.setAttribute("aria-hidden", "true");
    art.innerHTML =
      '<i class="xh-glow"></i>' +
      '<i class="xh-thread t1"></i><i class="xh-thread t2"></i>' +
      '<i class="xh-bauble b1"></i><i class="xh-bauble b2"></i>' +
      '<i class="xh-star s1"></i><i class="xh-star s2"></i><i class="xh-star s3"></i>' +
      '<i class="xh-star s4"></i><i class="xh-star s5"></i><i class="xh-star s6"></i>' +
      '<i class="xh-sprig"></i>';
    hero.insertBefore(art, hero.firstChild);
  }

  function decorateLogin(login) {
    if (!login.querySelector(".xmas-stars")) {
      const stars = document.createElement("div");
      stars.className = "xmas-stars";
      stars.setAttribute("aria-hidden", "true");
      login.insertBefore(stars, login.firstChild);
    }
    if (!login.querySelector(".xmas-scene")) {
      const scene = document.createElement("div");
      scene.className = "xmas-scene";
      scene.setAttribute("aria-hidden", "true");
      const wrap = login.querySelector(".wrap");
      if (wrap) login.insertBefore(scene, wrap); else login.appendChild(scene);
    }
    const wrap = login.querySelector(".wrap");
    if (wrap && !wrap.querySelector(".xmas-ribbon")) {
      const ribbon = document.createElement("div");
      ribbon.className = "xmas-ribbon";
      ribbon.innerHTML = '<span class="xr-star">✦</span><span>Mùa Giáng Sinh 2026</span><span class="xr-star">✦</span>';
      wrap.insertBefore(ribbon, wrap.firstChild);
    }
  }

  function run() {
    ensureSnow();
    document.querySelectorAll(".hero").forEach(decorateHero);
    document.querySelectorAll(".login-bg").forEach(decorateLogin);
  }

  if (!document.body) return;
  run();

  // Gộp các thay đổi DOM liên tiếp vào 1 khung hình để không ảnh hưởng hiệu năng
  let queued = false;
  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; run(); });
  };
  const mo = new MutationObserver(schedule);
  mo.observe(document.body, { childList: true, subtree: true });
})();
