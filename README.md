# 💰 Modern 3D Gelir-Gider Takip Uygulaması

Modern, interaktif ve 3D efektli gelir-gider takip uygulaması. React, GSAP ve Three.js ile geliştirilmiş, profesyonel tasarım ve animasyonlarla donatılmış tamamen frontend tabanlı web uygulaması.

## ✨ Özellikler

### 📈 Gelir Yönetimi
- Aylık gelir girişi
- Otomatik hesaplama

### 📊 Gider Kategorileri
- **Faturalar**: Su, Doğalgaz, Elektrik, Aidat, Telefon, İnternet, Benzin
- **Alışveriş**: Haftalık ve aylık hesaplama
- **Harçlıklar**: Enes ve Eyüp için kişi başı

### 🔄 Otomatik Hesaplamalar
- Fatura toplamı
- Alışveriş toplamı  
- Harçlık toplamı
- Toplam gider
- **İki Ayrı Kalan Para**:
  - Alışverişten kalan para (2000 TL bütçeden)
  - Gelirden kalan para (toplam gelirden)

### 💰 Kalan Para Takip Sistemi
- **Alışverişten Kalan**: Alışveriş bütçesinden artan para
- **Gelirden Kalan**: Toplam gelirden tüm giderler çıkarıldıktan sonra kalan
- **Birikmiş Para Yönetimi**: Kalan paraları biriktirme ve sonraki hesaplamalarda kullanma
- **Otomatik Kaydetme**: Tüm kalan paralar localStorage'da saklanır

### 💾 Veri Saklama
- Tarayıcı localStorage ile otomatik kaydetme
- Sayfa yenilendiğinde veriler korunur

### 📱 Responsive Tasarım
- Mobil uyumlu
- Modern ve temiz arayüz
- Renk kodlamaları (yeşil/kırmızı)

## 🚀 Kurulum ve Çalıştırma

### Gereksinimler
- Node.js (v14 veya üzeri)
- npm veya yarn

### Kurulum Adımları

1. **Bağımlılıkları yükleyin:**
   ```bash
   npm install
   ```

2. **Uygulamayı başlatın:**
   ```bash
   npm start
   ```

3. **Tarayıcınızda açın:**
   ```
   http://localhost:3000
   ```

### Production Build

```bash
npm run build
```

## 🎨 Teknik Detaylar

### Kullanılan Teknolojiler
- **React 18** - Modern UI framework
- **GSAP** - Profesyonel animasyonlar ve geçişler
- **Three.js** - 3D efektler ve görselleştirme
- **CSS3** - Modern styling, glassmorphism ve 3D efektler
- **localStorage** - Veri saklama
- **Responsive Design** - Mobil uyumlu tasarım

### Dosya Yapısı
```
src/
├── App.js          # Ana uygulama bileşeni
├── App.css         # Ana stil dosyası
├── index.js        # React entry point
└── index.css       # Global stiller

public/
└── index.html      # HTML template

package.json        # Proje konfigürasyonu
```

### Özellikler
- **3D Kartlar**: Hover efektleri ve derinlik hissi ile modern kartlar
- **GSAP Animasyonlar**: Profesyonel geçişler ve sayı animasyonları
- **Glassmorphism**: Modern cam efekti ve blur efektleri
- **Otomatik Hesaplama**: Kullanıcı değer girdiğinde tüm toplamlar anlık güncellenir
- **Veri Kalıcılığı**: localStorage ile veriler tarayıcıda saklanır
- **Responsive**: Tüm cihazlarda mükemmel görünüm
- **Accessibility**: Klavye navigasyonu ve screen reader desteği
- **Modern Tipografi**: Inter ve Poppins fontları ile profesyonel görünüm

## 📊 Kullanım

1. **Gelir Girişi**: Aylık gelirinizi girin
2. **Gider Girişi**: Her kategori için giderlerinizi girin
3. **Otomatik Hesaplama**: Tüm toplamlar otomatik hesaplanır
4. **Kalan Para Takibi**: 
   - Alışverişten kalan para (2000 TL bütçeden)
   - Gelirden kalan para (toplam gelirden)
5. **Birikmiş Para Yönetimi**:
   - Kalan parayı biriktir
   - Birikmiş parayı gelire ekle
   - Birikmiş parayı sıfırla

## 🎯 Renk Kodlaması

- **🟢 Yeşil**: Pozitif kalan bütçe
- **🔴 Kırmızı**: Negatif kalan bütçe
- **🔵 Mavi**: Gelir ve kategori başlıkları
- **⚪ Beyaz**: Temiz ve modern arka plan

## 🔧 Özelleştirme

Uygulama kolayca özelleştirilebilir:

- Yeni gider kategorileri eklenebilir
- Renk şeması değiştirilebilir
- Hesaplama mantığı güncellenebilir
- Yeni özellikler eklenebilir

## 📱 Mobil Uyumluluk

Uygulama tüm cihazlarda mükemmel çalışır:
- 📱 Mobil telefonlar
- 📱 Tabletler  
- 💻 Masaüstü bilgisayarlar
- 🖥️ Büyük ekranlar

## 🛡️ Güvenlik

- Veriler sadece tarayıcınızda saklanır
- Hiçbir veri sunucuya gönderilmez
- Tamamen offline çalışır

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

---

**💡 İpucu**: Verileriniz tarayıcınızda güvenle saklanır ve sayfa yenilendiğinde korunur!
