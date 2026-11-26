/**
 * ====================================================================
 * AURA HAIR & BEAUTY STUDIO - SALON YAPILANDIRMA DOSYASI
 * ====================================================================
 * Bu dosyadan salon adınızı, telefon numaranızı, WhatsApp numaranızı,
 * adresinizi, çalışma saatlerinizi ve hizmet listenizi kolayca değiştirebilirsiniz.
 */

const SALON_CONFIG = {
  // Salon Temel Bilgileri
  brand: {
    name: "L'AURA",
    fullName: "L'AURA Hair & Beauty Studio",
    tagline: "Kişiye Özel Lüks Saç Tasarımı & Estetik Güzellik",
    badge: "🌸 Kadın Kuaförü & Saç Tasarım Stüdyosu",
    experienceYears: "12+",
    happyClients: "18.500+",
    satisfactionRate: "%99.8"
  },

  // İletişim Bilgileri (WhatsApp Numarasını Buradan Güncelleyebilirsiniz)
  contact: {
    // WhatsApp Randevu Numarası (Ülke kodu ile, başında + veya boşluk olmadan)
    whatsappNumber: "905551234567", // Örnek: 905321112233
    displayPhone: "0 (555) 123 45 67",
    landline: "0 (212) 345 67 89",
    email: "randevu@laurahairbeauty.com",
    address: "Bağdat Caddesi No: 284/A, Kadıköy, İstanbul",
    city: "İstanbul / Kadıköy",
    googleMapsUrl: "https://maps.google.com/?q=Ba%C4%9Fdat+Caddesi+Kad%C4%B1k%C3%B6y+%C4%B0stanbul",
    instagramUsername: "laurahairbeauty",
    instagramUrl: "https://instagram.com/laurahairbeauty"
  },

  // Çalışma Saatleri
  workingHours: {
    weekdays: "09:00 - 19:30",
    saturday: "09:00 - 20:00",
    sunday: "10:30 - 18:00 (Özel Randevulu)",
    notice: "Pazar günleri gelin ve özel organizasyonlar için açık"
  },

  // Stilistler & Uzmanlar (Yerel Üretilen Yüksek Çözünürlüklü Görseller)
  stylists: [
    {
      id: "any",
      name: "Fark Etmez / İlk Müsait Uzman",
      title: "Müsait Olan Baş Stilist",
      image: "images/stylist_director.jpg"
    },
    {
      id: "zuleyha",
      name: "Züleyha Kara",
      title: "Kurucu & Saç Tasarım Direktörü",
      specialty: "Ombre, Sombre & Blonde Tasarımları",
      image: "images/stylist_director.jpg"
    },
    {
      id: "elif",
      name: "Elif Yılmaz",
      title: "Renklendirme & Balayaj Master",
      specialty: "Mikro Kaynak & Doğal Geçişler",
      image: "images/stylist_colorist.jpg"
    },
    {
      id: "asli",
      name: "Aslı Demir",
      title: "Keratin & Saç Botoksu Uzmanı",
      specialty: "Yoğun Onarım & Lüks Bakım Ritüelleri",
      image: "images/stylist_care.jpg"
    },
    {
      id: "selin",
      name: "Selin Aksoy",
      title: "Gelin Başı & Profesyonel Make-Up",
      specialty: "Porselen Makyaj & Trend Gelin Saçları",
      image: "images/stylist_makeup.jpg"
    }
  ],

  // Hizmetler Listesi (Yerel Üretilen Yüksek Çözünürlüklü Görseller)
  services: [
    {
      id: "sombre-ombre",
      category: "renk",
      title: "Sombre & Ombre Saç Tasarımı",
      description: "Dip tonunuza ve ten renginize özel harmoniyle açılan, yumuşak geçişli, saç sağlığını koruyan lüks renklendirme.",
      duration: "180 - 240 dk",
      price: "2.400 ₺'den başlayan",
      badge: "En Çok Tercih Edilen",
      popular: true,
      image: "images/sombre.jpg"
    },
    {
      id: "hair-cut-styling",
      category: "kesim",
      title: "Kişiye Özel Saç Kesimi & Fön",
      description: "Yüz hatlarınıza, saç dokunuza ve yaşam tarzınıza en uygun modern kesim mimarisi ve parlak fön şekillendirme.",
      duration: "45 - 60 dk",
      price: "650 ₺",
      badge: "İmza Tasarım",
      popular: false,
      image: "images/cut.jpg"
    },
    {
      id: "brushlight-balayage",
      category: "renk",
      title: "Brushlight & Doğal Balayaj",
      description: "Güneşte doğal açılmış ışıltı efekti veren, saçın sağlığını koruyan mikronize fırça renklendirme tekniği.",
      duration: "150 - 210 dk",
      price: "2.100 ₺'den başlayan",
      badge: "Trend",
      popular: true,
      image: "images/hero.jpg"
    },
    {
      id: "keratin-botox",
      category: "bakim",
      title: "Brezilya Fönü & Keratin Saç Botoksu",
      description: "Yıpranmış saç tellerini moleküler seviyede onaran, 4-6 ay pürüzsüz, elektriklenmeyen ve parlak saç sağlayan lüks bakım.",
      duration: "120 - 150 dk",
      price: "1.850 ₺",
      badge: "Yoğun Onarım",
      popular: true,
      image: "images/keratin.jpg"
    },
    {
      id: "olaplex-spa",
      category: "bakim",
      title: "Olaplex & Kérastase Fusio-Dose Spa",
      description: "Saç bağlarını yeniden inşa eden, kırılmaları önleyen ve derinlemesine nem kazandıran profesyonel salon seansı.",
      duration: "45 - 60 dk",
      price: "850 ₺",
      badge: "Ekspres Bakım",
      popular: false,
      image: "images/spa.jpg"
    },
    {
      id: "gelin-paketi",
      category: "gelin",
      title: "Gelin Saçı & Porselen Makyaj Paketi",
      description: "En özel gününüz için prova seansı, taç/duvak sabitleme, suya dayanıklı HD porselen makyaj ve kalıcı şekillendirme.",
      duration: "210 - 300 dk",
      price: "5.500 ₺",
      badge: "Gelin VIP",
      popular: true,
      image: "images/bridal.jpg"
    },
    {
      id: "mikro-kaynak",
      category: "kesim",
      title: "Görünmez Mikro Jel Kaynak",
      description: "Saça asla zarar vermeyen, hafif ve doğal %100 gerçek ham saç ile uzunluk ve yoğun dolgunluk kazandırma.",
      duration: "180 - 240 dk",
      price: "Ön Danışma ile",
      badge: "Özel Seans",
      popular: false,
      image: "images/after.jpg"
    },
    {
      id: "nail-art",
      category: "tirnak",
      title: "Medikal Manikür & Kalıcı Oje / Protez Tırnak",
      description: "Kusursuz tırnak tasarımı, tırnak eti bakımı, güçlendirici jel sistem ve trend pembe/french nail art uygulamaları.",
      duration: "60 - 90 dk",
      price: "750 ₺'den başlayan",
      badge: "Estetik",
      popular: false,
      image: "images/nailart.jpg"
    }
  ],

  // Müşteri Değerlendirmeleri
  reviews: [
    {
      name: "Selin Karaca",
      badge: "Doğrulanmış Müşteri",
      stars: 5,
      comment: "Yıllardır saçımı kimseye emanet edemezdim. Sombre için gittim ve inanılmaz bir sonuç aldım! Saçım tek bir tel bile yıpranmadı. Pembe konseptli salonun enerjisi ve kahveleri harika.",
      service: "Sombre & Saç Botoksu",
      avatar: "images/hero.jpg"
    },
    {
      name: "Merve Aydın",
      badge: "Doğrulanmış Müşteri",
      stars: 5,
      comment: "Düğün günümde gelin saçım ve makyajım tam hayalimdeki gibi oldu. Akşama kadar tek bir tel bozulmadı, makyajım asla akmadı. WhatsApp üzerinden hızlıca randevumu organize ettiler.",
      service: "Gelin Saçı & Makyaj",
      avatar: "images/bridal.jpg"
    },
    {
      name: "Burcu Özkan",
      badge: "Doğrulanmış Müşteri",
      stars: 5,
      comment: "Brezilya fönü ve keratin bakım yaptırdım. Duştan çıkıp kurutmam 5 dakika sürüyor artık! Ekibin güler yüzü ve profesyonelliği 10 üzerinden 10.",
      service: "Brezilya Fönü & Keratin",
      avatar: "images/keratin.jpg"
    }
  ]
};

// Global erişim
if (typeof window !== "undefined") {
  window.SALON_CONFIG = SALON_CONFIG;
}
