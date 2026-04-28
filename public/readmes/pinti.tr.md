# Pinti - Elit Kişisel Finans ve Varlık Oyunlaştırma Platformu

## 🌟 Vizyon (Pazarlama ve UX/UI)
Pinti, sıradan bir bütçe takip uygulaması değildir; finansal yönetimi eğlenceli ve görsel olarak zengin bir deneyime dönüştürmek için tasarlanmış dinamik, oyunlaştırılmış bir varlık büyütme platformudur. Kullanıcı motivasyonunu yüksek tutmak için modern estetiği davranışsal psikoloji ile harmanladık.

### ✨ Öne Çıkan UX/UI Özellikleri
- **Wealth Orbit (Varlık Yörüngesi)**: Finansal evreninizin büyüleyici, interaktif bir görselleştirmesi. Varlıklarınız ve harcamalarınız dinamik bir yörüngede dönerek servetinizin görsel bir özetini sunar.
- **Sinematik Animasyonlar**: Framer Motion ve GSAP ile güçlendirilmiş, sayfa geçişlerinden bütçe ayarlamalarına kadar her etkileşim akıcı, premium ve canlı hissettirir.
- **Glassmorphism ve Karanlık Mod**: Canlı renk paletleri, derin kontrastlar ve premium kaliteyi vurgulayan buzlu cam efektleriyle şık ve modern bir estetik.
- **Oyunlaştırılmış Finansal Büyüme**: Giriş serinizi (streak) canlı tutun, simülatörümüzdeki finansal "cezbedicilere" (temptations) karşı koyun ve finansal hedeflerinizi kişisel ikonlar ve temalarla özelleştirin.
- **Yapay Zeka Destekli İçgörüler**: Fişlerinizi tarayın (OCR) veya Gmail'inizi bağlayarak manuel veri girişi yapmadan harcamalarınızı otomatik olarak takip edin.
- **Kusursuz Duyarlılık (Responsive)**: Dokunmatik kaydırılabilir yatay kategori çubukları gibi özel mobil düzenlerle tüm cihazlarda piksel mükemmelliğinde bir deneyim.

## 🛠 Teknik Mimari (Frontend)
Hız, ölçeklenebilirlik ve mükemmel bir geliştirici deneyimi için inşa edildi. Pinti, React ekosisteminin en modern teknolojilerini kullanır.

### ⚙️ Teknoloji Yığını
- **Çekirdek**: React 19 + Vite (Ultra hızlı HMR ve optimize edilmiş derlemeler)
- **Stillendirme**: Tailwind CSS + erişilebilir ve özelleştirilebilir bileşenler için shadcn/ui
- **Animasyonlar**: Framer Motion ve GSAP
- **Veri Görselleştirme**: Recharts
- **Durum Yönetimi (State Management)**: React Context API (FeatureContext, GoalsContext) + İyimser (optimistic) UI güncellemeleri için LocalStorage
- **Ağ ve API**: Güçlü interceptor'lara sahip Axios (JWT token yenileme ve 401/403 yönlendirmelerini sorunsuz işler)
- **Çoklu Dil (Internationalization)**: i18next (TR/EN arası kesintisiz geçiş)
- **Araçlar**: Sürükle-bırak için `dnd-kit`, rapor dışa aktarımı için `jspdf` ve `xlsx`, ikonografi için `lucide-react`.

### 🛡 Üretim Ortamına Hazırlık
- **İyimser Arayüz (Optimistic UI)**: Bütçe veya hedef ekleme gibi etkileşimler arayüzü anında güncellerken arka planda senkronize olur (`withLoadingScreen: false`), böylece sayfa düzeni kaymalarını sıfıra indirir.
- **Dirençli Hata Yönetimi**: React Error Boundaries (`RouteErrorBoundary`) uygulamaları sayesinde, bir bileşendeki hatanın tüm paneli çökertmesi engellenir.
- **Güvenli Kimlik Doğrulama**: Yönlendirme ve veri erişimini güvence altına alan HTTP interceptor'ları ile tam JWT yönetimi.
- **Performans**: Anında yüklenme süreleri için dinamik kod bölme (code-splitting) ve varlık (asset) optimizasyonu.

## 🚀 Başlangıç

### Gereksinimler
- Node.js (v18+)
- npm veya yarn

### Kurulum
1. Depoyu klonlayın ve klasöre gidin.
2. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```
3. Ortam Değişkenlerini Ayarlayın:
   `.env.example` dosyasını `.env` olarak kopyalayın ve değişkenlerinizi ayarlayın (ör. `VITE_API_BASE_URL`).
4. Geliştirme Sunucusunu Başlatın:
   ```bash
   npm run dev
   ```

---
*Paramızla kurduğumuz ilişkiyi yeniden tanımlamak için tutkuyla geliştirildi.*
