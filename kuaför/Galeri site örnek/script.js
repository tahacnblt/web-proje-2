/* =====================================================
   AUTOLUX GALLERY - script.js
===================================================== */

/* ---- CAR DATA ---- */
const cars = [
  {
    id:1, brand:"BMW", name:"5 Series 520i", year:2024, fuel:"Benzin",
    trans:"Otomatik", km:"0 km", price:850000, cat:"sedan",
    badge:"new", badge_txt:"Yeni", img:"images/car_bmw_520i.jpg",
    specs_extra:{ "Motor":"2.0L TwinPower Turbo","Guc":"184 HP","Tork":"400 Nm","0-100":"7.5 sn","Renk":"Mineral Beyaz","Kasa":"Sedan" },
    slides:[
      { type:"img",      src:"images/car_bmw_520i.jpg", pos:"center",       label:"On Gorunum" },
      { type:"img-crop", src:"images/car_bmw_520i.jpg", pos:"left center",  label:"Far Detay" },
      { type:"img-crop", src:"images/car_bmw_520i.jpg", pos:"right center", label:"Yan Profil" },
      { type:"spec", label:"Teknik Ozellikler" }
    ]
  },
  {
    id:2, brand:"Mercedes-Benz", name:"GLE 400d 4MATIC", year:2024, fuel:"Dizel",
    trans:"9G-Tronic", km:"0 km", price:1250000, cat:"suv",
    badge:"hot", badge_txt:"Populer", img:"images/car_mercedes_gle.jpg",
    specs_extra:{ "Motor":"3.0L OM656 Dizel","Guc":"330 HP","Tork":"700 Nm","0-100":"5.7 sn","Renk":"Obsidian Siyah","Kasa":"SUV" },
    slides:[
      { type:"img",      src:"images/car_mercedes_gle.jpg", pos:"center",       label:"On Gorunum" },
      { type:"img-crop", src:"images/car_mercedes_gle.jpg", pos:"20% center",   label:"Izgara Detay" },
      { type:"img-crop", src:"images/car_mercedes_gle.jpg", pos:"right center", label:"Yan Profil" },
      { type:"spec", label:"Teknik Ozellikler" }
    ]
  },
  {
    id:3, brand:"Tesla", name:"Model S Plaid", year:2024, fuel:"Elektrik",
    trans:"Tek Kademe", km:"0 km", price:1800000, cat:"electric",
    badge:"electric", badge_txt:"Elektrik", img:"images/car_tesla_models.jpg",
    specs_extra:{ "Motor":"3x Elektrik Motor","Guc":"1020 HP","Tork":"1420 Nm","0-100":"2.1 sn","Renk":"Midnight Blue","Menzil":"650 km" },
    slides:[
      { type:"img",      src:"images/car_tesla_models.jpg", pos:"center",       label:"On Gorunum" },
      { type:"img-crop", src:"images/car_tesla_models.jpg", pos:"25% center",   label:"Far Detay" },
      { type:"img-crop", src:"images/car_tesla_models.jpg", pos:"right center", label:"Yan Profil" },
      { type:"spec", label:"Teknik Ozellikler" }
    ]
  },
  {
    id:4, brand:"Porsche", name:"911 GT3 RS", year:2024, fuel:"Benzin",
    trans:"PDK 7 Ileri", km:"0 km", price:3200000, cat:"sport",
    badge:"premium", badge_txt:"Premium", img:"images/car_porsche_911.jpg",
    specs_extra:{ "Motor":"4.0L Bokser 6","Guc":"525 HP","Tork":"470 Nm","0-100":"3.2 sn","Renk":"Guards Red","Uretim":"Sinirli Seri" },
    slides:[
      { type:"img",      src:"images/car_porsche_911.jpg", pos:"center",       label:"On Gorunum" },
      { type:"img-crop", src:"images/car_porsche_911.jpg", pos:"20% center",   label:"On Spoiler" },
      { type:"img-crop", src:"images/car_porsche_911.jpg", pos:"right center", label:"Kanat Detay" },
      { type:"spec", label:"Teknik Ozellikler" }
    ]
  },
  {
    id:5, brand:"Audi", name:"A6 40 TDI", year:2023, fuel:"Dizel",
    trans:"S-Tronic 7 Ileri", km:"28.000 km", price:720000, cat:"sedan",
    badge:"second", badge_txt:"2. El", img:"images/car_audi_a6.jpg",
    specs_extra:{ "Motor":"2.0L TDI 4-Silindir","Guc":"204 HP","Tork":"400 Nm","0-100":"7.3 sn","Renk":"Buzul Beyaz","Hasar Kaydi":"Yok" },
    slides:[
      { type:"img",      src:"images/car_audi_a6.jpg", pos:"center",       label:"On Gorunum" },
      { type:"img-crop", src:"images/car_audi_a6.jpg", pos:"15% center",   label:"Izgara Detay" },
      { type:"img-crop", src:"images/car_audi_a6.jpg", pos:"right center", label:"Yan Profil" },
      { type:"spec", label:"Teknik Ozellikler" }
    ]
  },
  {
    id:6, brand:"Range Rover", name:"Vogue SE", year:2024, fuel:"Benzin",
    trans:"ZF 8 Ileri Otomatik", km:"0 km", price:2100000, cat:"suv",
    badge:"new", badge_txt:"Yeni", img:"images/car_rangerover_vogue.jpg",
    specs_extra:{ "Motor":"3.0L P400 Benzin","Guc":"400 HP","Tork":"550 Nm","0-100":"5.4 sn","Renk":"Carpathian Grey","Kasa":"SUV" },
    slides:[
      { type:"img",      src:"images/car_rangerover_vogue.jpg", pos:"center",       label:"On Gorunum" },
      { type:"img-crop", src:"images/car_rangerover_vogue.jpg", pos:"20% center",   label:"Far Detay" },
      { type:"img-crop", src:"images/car_rangerover_vogue.jpg", pos:"right center", label:"Yan Profil" },
      { type:"spec", label:"Teknik Ozellikler" }
    ]
  },
  {
    id:7, brand:"Lamborghini", name:"Huracan EVO Spyder", year:2024, fuel:"Benzin",
    trans:"LDF 7 Ileri", km:"0 km", price:4500000, cat:"coupe",
    badge:"premium", badge_txt:"Premium", img:"images/car_lamborghini_huracan.jpg",
    specs_extra:{ "Motor":"5.2L V10 Atmosferik","Guc":"640 HP","Tork":"600 Nm","0-100":"3.1 sn","Renk":"Giallo Orion","Tip":"Spyder/Kabrio" },
    slides:[
      { type:"img",      src:"images/car_lamborghini_huracan.jpg", pos:"center",       label:"On Gorunum" },
      { type:"img-crop", src:"images/car_lamborghini_huracan.jpg", pos:"25% center",   label:"Kaporta Detay" },
      { type:"img-crop", src:"images/car_lamborghini_huracan.jpg", pos:"right center", label:"Arka Diffuser" },
      { type:"spec", label:"Teknik Ozellikler" }
    ]
  },
  {
    id:8, brand:"BMW", name:"iX xDrive50", year:2024, fuel:"Elektrik",
    trans:"Tek Kademe Otomatik", km:"0 km", price:980000, cat:"electric",
    badge:"electric", badge_txt:"Elektrik", img:"images/car_bmw_ix.jpg",
    specs_extra:{ "Motor":"2x Elektrik Motor","Guc":"523 HP","Tork":"765 Nm","0-100":"4.6 sn","Renk":"Mineral Beyaz","Menzil":"630 km" },
    slides:[
      { type:"img",      src:"images/car_bmw_ix.jpg", pos:"center",       label:"On Gorunum" },
      { type:"img-crop", src:"images/car_bmw_ix.jpg", pos:"20% center",   label:"Izgara & Far" },
      { type:"img-crop", src:"images/car_bmw_ix.jpg", pos:"right center", label:"Yan Profil" },
      { type:"spec", label:"Teknik Ozellikler" }
    ]
  },
  {
    id:9, brand:"Ferrari", name:"SF90 Stradale", year:2024, fuel:"Hibrit",
    trans:"F1-DCT 8 Ileri", km:"0 km", price:6800000, cat:"sport",
    badge:"premium", badge_txt:"Premium", img:"images/car_ferrari_sf90.jpg",
    specs_extra:{ "Motor":"4.0L V8 + 3x Elektrik","Guc":"1000 HP","Tork":"800 Nm","0-100":"2.5 sn","Renk":"Rosso Corsa","Tip":"Hibrit Supercar" },
    slides:[
      { type:"img",      src:"images/car_ferrari_sf90.jpg", pos:"center",       label:"On Gorunum" },
      { type:"img-crop", src:"images/car_ferrari_sf90.jpg", pos:"20% center",   label:"Burun Detay" },
      { type:"img-crop", src:"images/car_ferrari_sf90.jpg", pos:"right center", label:"Yan Profil" },
      { type:"spec", label:"Teknik Ozellikler" }
    ]
  },
  {
    id:10, brand:"Maserati", name:"Grecale GT", year:2024, fuel:"Benzin",
    trans:"ZF 8 Ileri Otomatik", km:"0 km", price:1650000, cat:"suv",
    badge:"new", badge_txt:"Yeni", img:"images/car_maserati_grecale.jpg",
    specs_extra:{ "Motor":"2.0L MHEV","Guc":"300 HP","Tork":"450 Nm","0-100":"5.3 sn","Renk":"Nero Enigma","Kasa":"SUV" },
    slides:[
      { type:"img",      src:"images/car_maserati_grecale.jpg", pos:"center",       label:"On Gorunum" },
      { type:"img-crop", src:"images/car_maserati_grecale.jpg", pos:"20% center",   label:"Izgara Detay" },
      { type:"img-crop", src:"images/car_maserati_grecale.jpg", pos:"right center", label:"Yan Profil" },
      { type:"spec", label:"Teknik Ozellikler" }
    ]
  },
  {
    id:11, brand:"BMW", name:"M4 Competition", year:2024, fuel:"Benzin",
    trans:"M-DCT 8 Ileri", km:"0 km", price:1950000, cat:"coupe",
    badge:"hot", badge_txt:"Populer", img:null,
    color:"linear-gradient(135deg,#003087,#0050c8)",
    specs_extra:{ "Motor":"3.0L S58 6-Silindir","Guc":"510 HP","Tork":"650 Nm","0-100":"3.9 sn","Renk":"Portimao Mavi","Kasa":"Coupe" },
    slides:[
      { type:"color", bg:"linear-gradient(135deg,#003087,#1a5fc8)", emoji:"🏎️", label:"On Gorunum" },
      { type:"color", bg:"linear-gradient(135deg,#001f6e,#0040b0)", emoji:"🔵", label:"Renk & Tasarim" },
      { type:"spec",  label:"Teknik Ozellikler" }
    ]
  },
  {
    id:12, brand:"Mercedes-Benz", name:"EQS 580", year:2024, fuel:"Elektrik",
    trans:"Tek Kademe Otomatik", km:"0 km", price:2450000, cat:"electric",
    badge:"electric", badge_txt:"Elektrik", img:null,
    color:"linear-gradient(135deg,#093028,#237A57)",
    specs_extra:{ "Motor":"2x Elektrik AMG","Guc":"523 HP","Tork":"855 Nm","0-100":"4.3 sn","Renk":"Obsidian Siyah","Menzil":"770 km" },
    slides:[
      { type:"color", bg:"linear-gradient(135deg,#093028,#237A57)", emoji:"⚡", label:"On Gorunum" },
      { type:"color", bg:"linear-gradient(135deg,#051e15,#0d3d28)", emoji:"🌿", label:"Renk & Tasarim" },
      { type:"spec",  label:"Teknik Ozellikler" }
    ]
  }
];

let filteredCars = [...cars];
let visibleCount  = 9;
let activeFilter  = "all";
let activeView    = "grid";

/* ---- HELPERS ---- */
function fmt(n) {
  return n.toLocaleString("tr-TR") + " TL";
}
function badgeClass(b) {
  var map = { new:"badge-new", hot:"badge-hot", electric:"badge-electric", premium:"badge-premium", second:"badge-second" };
  return map[b] || "badge-new";
}

/* ---- CARD HTML ---- */
function cardHTML(c) {
  var imgContent;
  if (c.img) {
    imgContent = '<img src="' + c.img + '" alt="' + c.brand + ' ' + c.name + '" loading="lazy" />';
  } else {
    imgContent = '<div class="card-img-fallback" style="background:' + (c.color || "#222") + '"><span style="font-size:5rem">🏎️</span></div>';
  }
  return '<article class="car-card reveal" data-id="' + c.id + '" data-cat="' + c.cat + '">' +
    '<div class="card-img-wrap">' +
      imgContent +
      '<div class="card-badge ' + badgeClass(c.badge) + '">' + c.badge_txt + '</div>' +
      '<button class="card-fav" data-id="' + c.id + '" aria-label="Favorilere ekle">' +
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>' +
      '</button>' +
      '<div class="card-overlay"><button class="btn-qv" data-id="' + c.id + '">🔍 Hizli Bak</button></div>' +
    '</div>' +
    '<div class="card-body">' +
      '<div class="card-brand">' + c.brand + '</div>' +
      '<div class="card-name">' + c.name + '</div>' +
      '<div class="card-specs">' +
        '<span class="spec-pill">' + c.year + '</span>' +
        '<span class="spec-pill">' + c.fuel + '</span>' +
        '<span class="spec-pill">' + c.trans + '</span>' +
        '<span class="spec-pill">' + c.km + '</span>' +
      '</div>' +
      '<div class="card-footer">' +
        '<div><div class="card-price-lbl">Fiyat</div><div class="card-price-val">' + fmt(c.price) + '</div></div>' +
        '<a href="#contact" class="btn-card-cta">Iletisim</a>' +
      '</div>' +
    '</div>' +
  '</article>';
}

/* ---- RENDER ---- */
function renderCards() {
  var grid = document.getElementById("carGrid");
  if (!grid) return;
  var slice = filteredCars.slice(0, visibleCount);
  grid.innerHTML = slice.map(cardHTML).join("");
  grid.className = "car-grid" + (activeView === "list" ? " list-view" : "");
  observeReveal();
  bindCardEvents();
  var btn = document.getElementById("loadMoreBtn");
  if (btn) btn.style.display = filteredCars.length <= visibleCount ? "none" : "";
}

/* ---- REVEAL ---- */
function observeReveal() {
  var obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(e, i) {
      if (e.isIntersecting) {
        setTimeout(function() { e.target.classList.add("visible"); }, i * 80);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal:not(.visible)").forEach(function(el) {
    obs.observe(el);
  });
}

/* ---- FAV & QUICK VIEW ---- */
var favSet = new Set();
function bindCardEvents() {
  document.querySelectorAll(".card-fav").forEach(function(btn) {
    var id = parseInt(btn.dataset.id);
    if (favSet.has(id)) btn.classList.add("active");
    btn.addEventListener("click", function(e) {
      e.stopPropagation();
      if (favSet.has(id)) { favSet.delete(id); btn.classList.remove("active"); }
      else { favSet.add(id); btn.classList.add("active"); }
    });
  });
  document.querySelectorAll(".btn-qv").forEach(function(btn) {
    btn.addEventListener("click", function(e) {
      e.stopPropagation();
      openModal(parseInt(btn.dataset.id));
    });
  });
}

/* ==============================================================
   MODAL SLIDER
   ============================================================== */
var sliderIndex = 0;
var sliderCar   = null;
var touchStartX = 0;

function buildSlide(slide, car) {
  /* --- Tam fotograf, normal crop --- */
  if (slide.type === "img") {
    return '<div class="slide">' +
      '<img src="' + slide.src + '" alt="' + car.name + '" style="object-position:center;" />' +
    '</div>';
  }
  /* --- Ayni fotograf, farkli crop pozisyonu + zoom --- */
  if (slide.type === "img-crop") {
    return '<div class="slide">' +
      '<img src="' + slide.src + '" alt="' + car.name + '" ' +
        'style="object-position:' + (slide.pos || "center") + '; transform:scale(1.35); transform-origin:' + (slide.pos || "center") + ';" />' +
    '</div>';
  }
  /* --- Renk/gradient slide (gorsel yok) --- */
  if (slide.type === "color") {
    return '<div class="slide slide-color" style="background:' + slide.bg + '">' +
      '<span class="slide-emoji">' + (slide.emoji || "🏎️") + '</span>' +
    '</div>';
  }
  /* --- Teknik ozellikler tablosu --- */
  if (slide.type === "spec") {
    var rows = Object.entries(car.specs_extra).map(function(kv) {
      return '<div class="spec-row"><span class="spec-k">' + kv[0] + '</span><span class="spec-v">' + kv[1] + '</span></div>';
    }).join("");
    return '<div class="slide slide-info">' +
      '<div class="slide-info-title">⚙️ Teknik Ozellikler</div>' +
      '<div class="spec-table">' + rows + '</div>' +
    '</div>';
  }
  return '<div class="slide"></div>';
}

function goSlide(i) {
  if (!sliderCar) return;
  sliderIndex = Math.max(0, Math.min(i, sliderCar.slides.length - 1));
  var track = document.getElementById("sliderTrack");
  if (track) track.style.transform = "translateX(-" + (sliderIndex * 100) + "%)";
  document.querySelectorAll(".sdot").forEach(function(d, idx) {
    d.classList.toggle("active", idx === sliderIndex);
  });
  var prev = document.getElementById("sliderPrev");
  var next = document.getElementById("sliderNext");
  if (prev) prev.style.opacity = sliderIndex === 0 ? "0.3" : "1";
  if (next) next.style.opacity = sliderIndex === sliderCar.slides.length - 1 ? "0.3" : "1";
  var lbl = document.getElementById("slideLabel");
  var ctr = document.getElementById("slideCounter");
  if (lbl) lbl.textContent = sliderCar.slides[sliderIndex].label;
  if (ctr) ctr.textContent = (sliderIndex + 1) + " / " + sliderCar.slides.length;
}

function openModal(id) {
  var c = null;
  for (var i = 0; i < cars.length; i++) { if (cars[i].id === id) { c = cars[i]; break; } }
  if (!c) return;
  sliderCar   = c;
  sliderIndex = 0;

  var slidesHTML = c.slides.map(function(s) { return buildSlide(s, c); }).join("");
  var dotsHTML   = c.slides.map(function(s, i) {
    return '<button class="sdot' + (i === 0 ? ' active' : '') + '" data-i="' + i + '" aria-label="Slayt ' + (i+1) + '"></button>';
  }).join("");

  var pillsHTML =
    '<div class="mci-pill"><span class="pill-icon">📅</span><span class="pill-lbl">Model Yili</span><span class="pill-val">' + c.year + '</span></div>' +
    '<div class="mci-pill"><span class="pill-icon">🛣️</span><span class="pill-lbl">Kilometre</span><span class="pill-val">' + c.km + '</span></div>' +
    '<div class="mci-pill"><span class="pill-icon">⛽</span><span class="pill-lbl">Yakit</span><span class="pill-val">' + c.fuel + '</span></div>' +
    '<div class="mci-pill"><span class="pill-icon">⚙️</span><span class="pill-lbl">Vites</span><span class="pill-val">' + c.trans + '</span></div>';

  var body = document.getElementById("modalBody");
  body.innerHTML =
    '<div class="modal-slider">' +
      '<div class="slider-viewport" id="sliderViewport">' +
        '<div class="slider-track" id="sliderTrack">' + slidesHTML + '</div>' +
      '</div>' +
      '<button class="sl-arrow sl-prev" id="sliderPrev" aria-label="Onceki">&#8249;</button>' +
      '<button class="sl-arrow sl-next" id="sliderNext" aria-label="Sonraki">&#8250;</button>' +
      '<div class="slider-bottom">' +
        '<div class="sl-label-wrap"><span id="slideLabel">' + c.slides[0].label + '</span><span id="slideCounter" class="sl-counter">1 / ' + c.slides.length + '</span></div>' +
        '<div class="slider-dots" id="sliderDots">' + dotsHTML + '</div>' +
      '</div>' +
    '</div>' +
    '<div class="modal-car-info">' +
      '<div class="mci-header">' +
        '<div><div class="mci-brand">' + c.brand + '</div><h2 class="mci-name">' + c.name + '</h2></div>' +
        '<div class="mci-price">' + fmt(c.price) + '</div>' +
      '</div>' +
      '<div class="mci-pills">' + pillsHTML + '</div>' +
      '<div class="mci-actions">' +
        '<a href="tel:+902121234567" class="btn-modal-cta">📞 Hemen Ara</a>' +
        '<a href="#contact" class="btn-modal-ghost" onclick="closeModal()">Mesaj Gonder</a>' +
      '</div>' +
    '</div>';

  document.querySelectorAll(".sdot").forEach(function(d) {
    d.addEventListener("click", function() { goSlide(parseInt(d.dataset.i)); });
  });
  document.getElementById("sliderPrev").addEventListener("click", function() { goSlide(sliderIndex - 1); });
  document.getElementById("sliderNext").addEventListener("click", function() { goSlide(sliderIndex + 1); });

  var vp = document.getElementById("sliderViewport");
  vp.addEventListener("touchstart", function(e) { touchStartX = e.touches[0].clientX; }, { passive:true });
  vp.addEventListener("touchend",   function(e) {
    var diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) goSlide(diff > 0 ? sliderIndex + 1 : sliderIndex - 1);
  });

  goSlide(0);
  document.getElementById("modalOv").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  var ov = document.getElementById("modalOv");
  if (ov) ov.classList.remove("open");
  document.body.style.overflow = "";
}

document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalOv").addEventListener("click", function(e) {
  if (e.target === document.getElementById("modalOv")) closeModal();
});
document.addEventListener("keydown", function(e) {
  var ov = document.getElementById("modalOv");
  if (!ov || !ov.classList.contains("open")) return;
  if (e.key === "ArrowRight") goSlide(sliderIndex + 1);
  if (e.key === "ArrowLeft")  goSlide(sliderIndex - 1);
  if (e.key === "Escape")     closeModal();
});

/* ---- FILTER TABS ---- */
document.getElementById("filterTabs").addEventListener("click", function(e) {
  var tab = e.target.closest(".ftab");
  if (!tab) return;
  document.querySelectorAll(".ftab").forEach(function(t) { t.classList.remove("active"); });
  tab.classList.add("active");
  activeFilter = tab.dataset.cat;
  filteredCars = activeFilter === "all" ? cars.slice() : cars.filter(function(c) { return c.cat === activeFilter; });
  sortCars(document.getElementById("sortSel").value);
  visibleCount = 9;
  renderCards();
});

function sortCars(val) {
  if (val === "asc")  filteredCars.sort(function(a,b) { return a.price - b.price; });
  else if (val === "desc") filteredCars.sort(function(a,b) { return b.price - a.price; });
  else if (val === "year") filteredCars.sort(function(a,b) { return b.year - a.year; });
}
document.getElementById("sortSel").addEventListener("change", function(e) {
  sortCars(e.target.value); renderCards();
});

document.querySelectorAll(".vbtn").forEach(function(btn) {
  btn.addEventListener("click", function() {
    document.querySelectorAll(".vbtn").forEach(function(b) { b.classList.remove("active"); });
    btn.classList.add("active");
    activeView = btn.dataset.v;
    renderCards();
  });
});

document.getElementById("loadMoreBtn").addEventListener("click", function() {
  visibleCount += 6;
  renderCards();
});

/* ---- NAVBAR SCROLL ---- */
var navbar = document.getElementById("navbar");
var bttBtn = document.getElementById("btt");
window.addEventListener("scroll", function() {
  if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 40);
  if (bttBtn) bttBtn.classList.toggle("show", window.scrollY > 400);
}, { passive:true });

/* ---- HAMBURGER ---- */
var ham = document.getElementById("hamburger");
var navLinksEl = document.getElementById("navLinks");
if (ham && navLinksEl) {
  ham.addEventListener("click", function() {
    var open = ham.classList.toggle("open");
    navLinksEl.classList.toggle("open", open);
    ham.setAttribute("aria-expanded", open);
  });
  document.querySelectorAll(".nav-link").forEach(function(l) {
    l.addEventListener("click", function() {
      ham.classList.remove("open");
      navLinksEl.classList.remove("open");
    });
  });
}

/* ---- ACTIVE NAV ON SCROLL ---- */
document.querySelectorAll("section[id]").forEach(function(sec) {
  new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) {
        document.querySelectorAll(".nav-link").forEach(function(l) {
          l.classList.toggle("active", l.getAttribute("href") === "#" + sec.id);
        });
      }
    });
  }, { threshold: 0.4 }).observe(sec);
});

/* ---- COUNTERS ---- */
function animateCounter(el) {
  var target = parseInt(el.dataset.target);
  var dur = 1500, start = performance.now();
  function step(now) {
    var p = Math.min((now - start) / dur, 1);
    var ease = p < 0.5 ? 2*p*p : -1+(4-2*p)*p;
    el.textContent = Math.round(ease * target);
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
}
document.querySelectorAll(".stat-num").forEach(function(el) {
  new IntersectionObserver(function(entries) {
    entries.forEach(function(e) { if (e.isIntersecting) animateCounter(e.target); });
  }, { threshold: 0.5 }).observe(el);
});

/* ---- BACK TO TOP ---- */
if (bttBtn) {
  bttBtn.addEventListener("click", function() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---- CONTACT FORM ---- */
var cForm = document.getElementById("cForm");
if (cForm) {
  cForm.addEventListener("submit", function(e) {
    e.preventDefault();
    var ok = document.getElementById("formOk");
    if (ok) ok.style.display = "block";
    cForm.querySelectorAll("input,select,textarea").forEach(function(f) { f.value = ""; });
    setTimeout(function() { if (ok) ok.style.display = "none"; }, 5000);
  });
}

/* ---- INIT ---- */
renderCards();
observeReveal();