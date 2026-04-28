# Seldarzu Travel AI 🌍✈️

### 🌟 Genel Bakış
**Seldarzu Travel AI**, yapay zeka destekli, etkileşimli bir seyahat asistanı ve harita keşif web uygulamasıdır. Gerçek zamanlı coğrafi verileri, özel ve akıllı bir puanlama algoritmasıyla birleştirerek yeni şehirleri ve gizli kalmış mekanları (hidden gems) keşfetme şeklinizi dönüştürür. İster lüks alışveriş noktaları, ister yüksek puanlı restoranlar veya estetik kafeler arıyor olun, Seldarzu Travel AI sizin için en kusursuz önerileri derler.

### ✨ Temel Özellikler
- **3D Küre Deneyimi:** Kusursuz bir şekilde 2D gelişmiş harita arayüzüne geçiş yapan, nefes kesici, etkileşimli 3 boyutlu dönen bir dünya haritası ile başlar.
- **Derin Tarama (Yarıçap Araması):** En iyi noktaları bulmak için bulunduğunuz çevreyi tarayan ve kesin sonuçlar için katı coğrafi sınırlar uygulayan gerçek zamanlı konum taraması.
- **Akıllı Veri Motoru (Data Engine):** Google Haritalar puanlarını, yorum sayılarını, fiyat cezalarını ve "gizli cevher" bonuslarını hesaba katarak turistik tuzakları filtreleyen ve yerel favorileri öne çıkaran özel bir algoritma kullanır.
- **Premium Glassmorphism Arayüz:** Hem masaüstü hem de modern mobil cihazlar (iPhone 15+ optimize) için tasarlanmış şık, karanlık temalı, son derece duyarlı (responsive) bir kullanıcı arayüzü.
- **Asenkron Veri Çekimi:** Eşzamanlı arka plan görevleri (threading) kullanılarak hızlı ve kesintisiz veri yüklemesi.

### 💻 Kullanılan Teknolojiler
#### Frontend
- **React 19 & Vite:** Işık hızında derleme aracı ve modern React bileşenleri.
- **React Globe.gl:** Etkileşimli 3D WebGL küresini oluşturmak için.
- **MapLibre GL & React Map GL:** Yüksek performanslı, özelleştirilebilir vektör haritaları.
- **Lucide React:** Modern ve tutarlı ikon setleri.
- **TailwindCSS / Vanilla CSS:** Dinamik animasyonlara ve "glassmorphism" (cam efekti) konseptine odaklanan modern tasarımlar.

#### Backend
- **FastAPI (Python):** Yüksek performanslı, asenkron RESTful API altyapısı.
- **Pandas:** Çekirdek Seyahat Motoru puanlaması ve veri manipülasyonu için kullanıldı.
- **Google Haritalar Places API (Yeni):** Orijinal, güncel konum verileri, fotoğraflar ve puanları çekmek için entegre edildi.
- **Concurrent Futures (Threading):** Gecikmeyi en aza indirmek ve kullanıcı deneyimini iyileştirmek adına Google API isteklerini optimize etmek için kullanıldı.

### 🚀 Nasıl Çalıştırılır
1. **Backend:**
   ```bash
   python server.py
   # http://localhost:8000 portunda çalışır
   ```
2. **Frontend:**
   ```bash
   cd web_app
   npm install
   npm run dev
   # http://localhost:5173 portunda çalışır
   ```
