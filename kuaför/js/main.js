/**
 * ====================================================================
 * L'AURA HAIR & BEAUTY STUDIO - MAIN INTERACTIVE JAVASCRIPT
 * ====================================================================
 * - WhatsApp Akıllı Randevu Oluşturucu ve Canlı Mesaj Önizleme
 * - Mobil Menü Çekmecesi & Dokunmatik Etkileşimler
 * - Öncesi / Sonrası (Before/After) Sürgüsü (Fare & Dokunmatik Uyumlu)
 * - Dinamik Hizmetler & Kategori Filtreleme
 * - Fotoğraf Galerisi & Lightbox Modal
 * - Canlı Açık/Kapalı Çalışma Durumu
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Yapılandırmayı Al (config.js)
  const config = window.SALON_CONFIG || {
    brand: { name: "L'AURA", fullName: "L'AURA Hair & Beauty Studio" },
    contact: { whatsappNumber: "905551234567", displayPhone: "0 (555) 123 45 67" },
    services: [],
    stylists: []
  };

  // 2. Mobil Menü Yönetimi
  initMobileMenu();

  // 3. Çalışma Durumu (Açık / Kapalı) Kontrolü
  initSalonStatus();

  // 4. Hizmetleri ve Filtreleri Başlat
  initServices(config.services);

  // 5. Randevu Formunu ve WhatsApp Canlı Önizlemesini Başlat
  initAppointmentEngine(config);

  // 6. Öncesi / Sonrası (Before / After) Sürgüsü
  initBeforeAfterSlider();

  // 7. Galeri & Lightbox
  initGalleryLightbox();

  // 8. Navbar Kaydırma Efekti
  initNavbarScroll();

  // 9. Config Bilgilerini Tüm Linklere ve Metinlere Eşitle
  syncConfigWithDom(config);
});

/* ==========================================================================
   CONFIG & DOM EŞİTLEME (Tüm WhatsApp & Telefon Linklerini Otomatik Günceller)
   ========================================================================== */
function syncConfigWithDom(config) {
  if (!config || !config.contact) return;
  const cleanNumber = (config.contact.whatsappNumber || "905551234567").replace(/[^0-9]/g, '');
  
  // Tüm WhatsApp linklerini güncelle
  const waLinks = document.querySelectorAll('a[href*="wa.me"]');
  waLinks.forEach(link => {
    link.href = `https://wa.me/${cleanNumber}`;
  });

  // Telefon linklerini güncelle
  if (config.contact.displayPhone) {
    const rawTel = config.contact.displayPhone.replace(/[^0-9+]/g, '');
    const telLinks = document.querySelectorAll('a[href^="tel:"]');
    telLinks.forEach(link => {
      link.href = `tel:${rawTel}`;
    });
  }
}

/* ==========================================================================
   2. MOBİL MENÜ YÖNETİMİ
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const menuWrapper = document.getElementById('nav-menu-wrapper');
  const backdrop = document.getElementById('nav-backdrop');
  const navLinks = document.querySelectorAll('.nav-link, .drawer-footer-actions .btn');

  if (!toggleBtn || !menuWrapper) return;

  function toggleMenu() {
    const isOpen = menuWrapper.classList.contains('active');
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  function openMenu() {
    toggleBtn.classList.add('active');
    menuWrapper.classList.add('active');
    if (backdrop) backdrop.classList.add('active');
    document.body.style.overflow = 'hidden'; // Sayfa arkada kaymasın
  }

  function closeMenu() {
    toggleBtn.classList.remove('active');
    menuWrapper.classList.remove('active');
    if (backdrop) backdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  toggleBtn.addEventListener('click', toggleMenu);
  if (backdrop) backdrop.addEventListener('click', closeMenu);

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });
}

/* ==========================================================================
   3. CANLI SALON ÇALIŞMA DURUMU
   ========================================================================== */
function initSalonStatus() {
  const statusElement = document.getElementById('live-status-text');
  const indicator = document.getElementById('status-indicator');
  if (!statusElement) return;

  const now = new Date();
  const day = now.getDay(); // 0: Pazar, 1: Pzt, ..., 6: Cts
  const hour = now.getHours();
  const minute = now.getMinutes();
  const timeInMinutes = hour * 60 + minute;

  let isOpen = false;
  let text = "Şu An Açık";

  // Hafta içi & Cumartesi: 09:00 - 19:30 (540 - 1170 dk)
  if (day >= 1 && day <= 6) {
    if (timeInMinutes >= 540 && timeInMinutes <= 1170) {
      isOpen = true;
      text = "Şu An Açığız (Kapanış: 19:30)";
    } else {
      isOpen = false;
      text = "Şu An Kapalıyız (Açılış: 09:00)";
    }
  } else {
    // Pazar: 10:30 - 18:00 (Özel Randevulu)
    if (timeInMinutes >= 630 && timeInMinutes <= 1080) {
      isOpen = true;
      text = "Bugün Randevulu Açığız";
    } else {
      isOpen = false;
      text = "Pazar: Özel Randevulu";
    }
  }

  statusElement.textContent = text;
  if (indicator) {
    indicator.style.background = isOpen ? '#25D366' : '#ff9800';
    indicator.style.boxShadow = isOpen ? '0 0 8px #25D366' : '0 0 8px #ff9800';
  }
}

/* ==========================================================================
   4. HİZMETLER VE KATEGORİ FİLTRELEME
   ========================================================================== */
function initServices(services) {
  const grid = document.getElementById('services-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');

  if (!grid || !services || services.length === 0) return;

  function render(filter = 'all') {
    grid.innerHTML = '';
    const filtered = filter === 'all' 
      ? services 
      : services.filter(s => s.category === filter);

    filtered.forEach(service => {
      const card = document.createElement('div');
      card.className = 'service-card';
      card.innerHTML = `
        <div class="service-thumb">
          <img src="${service.image}" alt="${service.title}" loading="lazy" />
          <span class="service-tag">${service.badge || 'Özel'}</span>
          <span class="service-duration">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            ${service.duration}
          </span>
        </div>
        <div class="service-body">
          <h3 class="service-title">${service.title}</h3>
          <p class="service-desc">${service.description}</p>
          <div class="service-footer">
            <div class="service-price-block">
              <span class="price-label">Fiyat</span>
              <span class="price-value">${service.price}</span>
            </div>
            <button type="button" class="service-action-btn select-service-btn" data-service-id="${service.id}" data-service-title="${service.title}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2z"/>
              </svg>
              Randevu Seç
            </button>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });

    // Kartlardaki "Randevu Seç" butonlarına dinleyici ekle
    attachServiceSelectButtons();
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      render(btn.dataset.category);
    });
  });

  render('all');
}

function attachServiceSelectButtons() {
  const buttons = document.querySelectorAll('.select-service-btn');
  const serviceSelect = document.getElementById('booking-service');
  const bookingSection = document.getElementById('randevu');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const serviceId = btn.getAttribute('data-service-id');
      const serviceTitle = btn.getAttribute('data-service-title');

      if (serviceSelect) {
        serviceSelect.value = serviceTitle || serviceId;
        // Tetikle ki önizleme güncellensin
        serviceSelect.dispatchEvent(new Event('change'));
      }

      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

/* ==========================================================================
   5. AKILLI WHATSAPP RANDEVU MOTORU & CANLI ÖNİZLEME
   ========================================================================== */
function initAppointmentEngine(config) {
  const nameInput = document.getElementById('booking-name');
  const phoneInput = document.getElementById('booking-phone');
  const serviceSelect = document.getElementById('booking-service');
  const stylistSelect = document.getElementById('booking-stylist');
  const dateInput = document.getElementById('booking-date');
  const timeSelect = document.getElementById('booking-time');
  const noteInput = document.getElementById('booking-note');
  
  const chatBubble = document.getElementById('chat-preview-text');
  const chatTime = document.getElementById('chat-preview-time');
  const sendWhatsAppBtn = document.getElementById('send-whatsapp-btn');
  const salonNameDisplay = document.getElementById('preview-salon-name');

  if (!chatBubble || !sendWhatsAppBtn) return;

  if (salonNameDisplay) {
    salonNameDisplay.textContent = config.brand.fullName || config.brand.name;
  }

  // Randevu Formu Açılır Menülerini Doldur (Hizmetler)
  if (serviceSelect && config.services) {
    serviceSelect.innerHTML = '<option value="">-- Lütfen Hizmet Seçiniz --</option>';
    config.services.forEach(s => {
      const opt = document.createElement('option');
      opt.value = s.title;
      opt.textContent = `${s.title} (${s.price})`;
      serviceSelect.appendChild(opt);
    });
  }

  // Stilistleri Doldur
  if (stylistSelect && config.stylists) {
    stylistSelect.innerHTML = '';
    config.stylists.forEach(st => {
      const opt = document.createElement('option');
      opt.value = st.name;
      opt.textContent = `${st.name} - ${st.title}`;
      stylistSelect.appendChild(opt);
    });
  }

  // Tarih Girişine Minimum Bugün Kısıtı Ekle
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today; // Varsayılan olarak bugünü seç
  }

  // Saat Dilimlerini Doldur (09:30'dan 19:00'a yarımşar saatlik)
  if (timeSelect) {
    timeSelect.innerHTML = '';
    const hours = ['09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00'];
    hours.forEach(h => {
      const opt = document.createElement('option');
      opt.value = h;
      opt.textContent = h;
      if (h === '14:00') opt.selected = true;
      timeSelect.appendChild(opt);
    });
  }

  // Mesaj Üretici Fonksiyon
  function generateMessage() {
    const name = nameInput?.value.trim() || "[Adınız Soyadınız]";
    const phone = phoneInput?.value.trim() || "[Telefon Numaranız]";
    const service = serviceSelect?.value || "[Seçtiğiniz Hizmet]";
    const stylist = stylistSelect?.value || "Fark Etmez / İlk Müsait Uzman";
    const dateRaw = dateInput?.value || "";
    const time = timeSelect?.value || "14:00";
    const note = noteInput?.value.trim() || "";

    let formattedDate = "[Tarih]";
    if (dateRaw) {
      const parts = dateRaw.split('-');
      if (parts.length === 3) {
        formattedDate = `${parts[2]}.${parts[1]}.${parts[0]}`;
      }
    }

    let msg = `🌸 *Merhaba ${config.brand.name} Ekibi,*\nWeb siteniz üzerinden randevu talebi oluşturmak istiyorum:\n\n`;
    msg += `👤 *Ad Soyad:* ${name}\n`;
    msg += `📞 *Telefon:* ${phone}\n`;
    msg += `💇‍♀️ *İstenen Hizmet:* ${service}\n`;
    msg += `✨ *Tercih Edilen Uzman:* ${stylist}\n`;
    msg += `📅 *Randevu Tarihi:* ${formattedDate}\n`;
    msg += `⏰ *Tercih Edilen Saat:* ${time}\n`;

    if (note) {
      msg += `📝 *Özel Not / İstek:* ${note}\n`;
    }

    msg += `\nMüsaitliğinizi teyit edebilir misiniz? Şimdiden teşekkürler! ✨`;

    return msg;
  }

  // Canlı Önizlemeyi Güncelle
  function updatePreview() {
    const msg = generateMessage();
    // WhatsApp formatlama işaretlerini görselde yumuşat
    const displayMsg = msg
      .replace(/\*(.*?)\*/g, '<strong>$1</strong>');

    chatBubble.innerHTML = displayMsg;

    if (chatTime) {
      const d = new Date();
      const h = String(d.getHours()).padStart(2, '0');
      const m = String(d.getMinutes()).padStart(2, '0');
      chatTime.innerHTML = `${h}:${m} <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
    }
  }

  // Form elemanlarına olay dinleyicisi ekle
  const formElements = [nameInput, phoneInput, serviceSelect, stylistSelect, dateInput, timeSelect, noteInput];
  formElements.forEach(el => {
    if (el) {
      el.addEventListener('input', updatePreview);
      el.addEventListener('change', updatePreview);
    }
  });

  // İlk yüklemede önizlemeyi doldur
  updatePreview();

  // WhatsApp Gönder Butonu Tıklaması
  sendWhatsAppBtn.addEventListener('click', (e) => {
    e.preventDefault();

    const name = nameInput?.value.trim();
    const service = serviceSelect?.value;

    // Basit doğrulama
    if (!name || name.length < 2) {
      alert("Lütfen adınızı ve soyadınızı belirtiniz.");
      nameInput?.focus();
      return;
    }

    if (!service) {
      alert("Lütfen almak istediğiniz kuaför hizmetini seçiniz.");
      serviceSelect?.focus();
      return;
    }

    const message = generateMessage();
    const cleanNumber = config.contact.whatsappNumber.replace(/[^0-9]/g, '');
    const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;

    // Yeni sekmede WhatsApp'ı aç
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  });
}

/* ==========================================================================
   6. ÖNCESİ / SONRASI (BEFORE / AFTER) SÜRGÜSÜ
   ========================================================================== */
function initBeforeAfterSlider() {
  const box = document.getElementById('ba-box');
  const beforeImg = document.getElementById('ba-before-layer');
  const handle = document.getElementById('ba-slider-handle');

  if (!box || !beforeImg || !handle) return;

  let isDragging = false;

  function setPosition(xPos) {
    const rect = box.getBoundingClientRect();
    let x = xPos - rect.left;
    if (x < 0) x = 0;
    if (x > rect.width) x = rect.width;

    const percent = (x / rect.width) * 100;
    beforeImg.style.width = `${percent}%`;
    handle.style.left = `${percent}%`;
  }

  // Fare Olayları
  box.addEventListener('mousedown', (e) => {
    isDragging = true;
    setPosition(e.clientX);
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    setPosition(e.clientX);
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });

  // Dokunmatik Olaylar (Akıllı Telefonlar İçin)
  box.addEventListener('touchstart', (e) => {
    isDragging = true;
    if (e.touches && e.touches[0]) {
      setPosition(e.touches[0].clientX);
    }
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    if (e.touches && e.touches[0]) {
      setPosition(e.touches[0].clientX);
    }
  }, { passive: true });

  window.addEventListener('touchend', () => {
    isDragging = false;
  });
}

/* ==========================================================================
   7. GALERİ LIGHTBOX MODAL
   ========================================================================== */
function initGalleryLightbox() {
  const items = document.querySelectorAll('.gallery-item');
  const modal = document.getElementById('lightbox-modal');
  const modalImg = document.getElementById('lightbox-img');
  const closeBtn = document.getElementById('lightbox-close');

  if (!modal || !modalImg) return;

  items.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (img) {
        modalImg.src = img.src;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // ESC tuşu ile kapatma
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

/* ==========================================================================
   8. NAVBAR KAYDIRMA VE ANİMASYON
   ========================================================================== */
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });
}
