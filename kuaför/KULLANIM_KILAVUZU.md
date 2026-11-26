# ✨ L'AURA Hair & Beauty Studio - Web Sitesi Kullanım ve Yönetim Kılavuzu

Tebrikler! Kadın kuaförünüz için hazırlanan modern, gösterişli ve WhatsApp randevu odaklı web siteniz kullanıma hazırdır.

Bu web sitesi, hiçbir karmaşık kuruluma veya sunucuya ihtiyaç duymadan doğrudan çalışacak şekilde tasarlanmıştır.

---

## 🚀 Siteyi Nasıl Açarım?

1. Masaüstünüzdeki **`kuaför`** klasörünü açın.
2. İçindeki **`index.html`** dosyasına çift tıklayın.
3. Web siteniz varsayılan tarayıcınızda (Chrome, Edge, Safari vb.) anında açılacaktır!

---

## 📱 WhatsApp Numarasını ve Salon Bilgilerini Nasıl Değiştiririm?

Sitenin tüm bilgileri (salon adı, WhatsApp numarası, telefon, adres, hizmet fiyatları ve çalışma saatleri) tek bir dosya üzerinden yönetilmektedir.

1. **`js`** klasörü içerisindeki **`config.js`** dosyasını Not Defteri veya herhangi bir metin düzenleyici ile açın.
2. Aşağıdaki alanları kendi kuaför salonunuza göre güncelleyin:

```javascript
// İletişim Bilgileri
contact: {
  // WhatsApp Randevu Numaranız (Ülke kodu ile, başında + olmadan)
  whatsappNumber: "905551234567", // <-- Buraya kendi numaranızı yazın!
  displayPhone: "0 (555) 123 45 67",
  email: "info@salonunuz.com",
  address: "Bağdat Caddesi No: 284/A, Kadıköy, İstanbul",
  instagramUsername: "salonunuzun_instagrami",
  ...
}
```

3. Dosyayı kaydedin (`Ctrl + S`) ve tarayıcınızı yenileyin (`F5`). Sitedeki tüm WhatsApp butonları, formlar ve linkler otomatik olarak yeni numaranıza bağlanacaktır!

---

## 💎 Sitede Neler Var?

1. **Göz Alıcı Karşılama (Hero Section)**:
   - Modern Dark & Champagne Gold lüks tasarım dili.
   - Dikkat çekici manşetler, ödül rozetleri ve dinamik istatistik sayaçları (12+ Yıl, 18.500+ Mutlu Müşteri, %99.8 Memnuniyet).
2. **Akıllı WhatsApp Randevu Sihirbazı (Özel Alan)**:
   - Müşterinin adını, telefonunu, almak istediği hizmeti, tercih ettiği stilisti, tarih ve saatini seçebildiği etkileşimli alan.
   - **Canlı WhatsApp Konuşma Balonu Önizlemesi**: Müşteri formu doldururken mesajının WhatsApp'ta nasıl gözükeceğini eşzamanlı olarak görür.
   - Tek tıkla önceden hazırlanmış, nazik ve eksiksiz bir mesajla WhatsApp'ı açar.
3. **Kusursuz Mobil Uyumluluk (Mobile-First)**:
   - Akıllı telefonlarda sağdan kayan şık cam efektli mobil menü.
   - Ekranın altında sürekli parlayan ve kolay tıklanabilen yüzen (floating) WhatsApp randevu butonu.
   - Dokunmatik ekranlara ve iOS Safe Area çentiğine tam uyumluluk.
4. **İnteraktif Öncesi / Sonrası (Before & After) Saç Değişim Sürgüsü**:
   - Müşterilerin farenin imleciyle veya mobilde parmaklarıyla sağa sola kaydırarak saç dönüşümünü canlı olarak görebileceği etkileşimli karşılaştırma aracı.
5. **Hizmet Menüsü & Fiyat Kataloğu**:
   - Kategori filtreleme: Renklendirme, Kesim, Keratin Botoks, Gelin Başı, Nail Art.
   - Her hizmet kartında "Randevu Seç" butonu; tıklandığında randevu formunu otomatik doldurur.
6. **Uzman Stilist Ekibi**:
   - Kuaför ekibinizi ve uzmanlık alanlarını tanıtan lüks kartlar.
7. **Fotoğraf Galerisi & Büyütme (Lightbox)**:
   - Tıklandığında fotoğrafları karartmalı ekranda tam boy gösteren şık galeri.
8. **Canlı Salon Açık/Kapalı Durumu**:
   - Kullanıcının girdiği güne ve saate göre *"Şu An Açığız"* veya *"Şu An Kapalıyız"* rozetini dinamik olarak gösterir.
9. **Google Haritalar & İletişim**:
   - Salonun konumu, yol tarifi bağlantısı ve doğrudan arama butonları.

---

## 🌐 Web Sitenizi Yayına Alma (Domain / Hosting)

Web sitenizi internette herkese açık hale getirmek isterseniz:
- **Netlify, Vercel, GitHub Pages** veya **Firebase Hosting** gibi ücretsiz platformlara bu klasörü sürükleyip bırakarak 1 dakikada yayına alabilirsiniz.
- Veya herhangi bir hosting sağlayıcısından aldığınız cPanel/FTP alanına bu klasördeki dosyaları yükleyebilirsiniz.
