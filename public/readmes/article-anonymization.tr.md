# Makale Anonimleştirme – Akademik Makale İnceleme Sistemi

**PDF anonimleştirme**, **hakem atama** ve **nihai karar PDF oluşturma** işlemlerini destekleyen web tabanlı bir akademik makale inceleme iş akışı.  
Sistem, yazar tanımlayıcı bilgilerin belge yapısını korurken hakemlerden gizlenmesi gereken senaryolar için tasarlanmıştır.

---

## 🎯 Amaç

Bu proje, şunları yaparak **çift kör / tek kör akademik inceleme iş akışlarını** desteklemeyi amaçlamaktadır:
- Sunulan PDF'lerdeki yazar tanımlayıcı bilgileri otomatik olarak anonimleştirme
- Editör (yönetici), hakem ve yazar akışlarını yönetme
- İnceleme sürecinden sonra nihai PDF çıktılarını oluşturma

---

## ✨ Özellikler

- 📄 Makale yükleme ve yönetimi  
- 🕵️ PDF anonimleştirme (yapılandırılabilir: yazar adı, kurum, e-posta)  
- 👤 Rol tabanlı iş akışı:
  - **Yönetici / Editör**
  - **Hakem (Reviewer)**
  - **Yazar / Kullanıcı**
- 🧠 Python destekli anonimleştirme yardımcıları (NLP / PDF işleme)
- 🧾 Değerlendirme sonrası nihai PDF oluşturma
- 🌐 Web tabanlı kullanıcı arayüzü (PHP)

---

## 🧱 Teknoloji Yığını

| Katman            | Teknoloji |
|-------------------|------------|
| Backend / Arayüz  | PHP |
| PDF / NLP Araçları| Python |
| Bağımlılık Yönetimi| Composer |
| Frontend          | HTML / CSS / JavaScript |

---

## 📁 Proje Yapısı

```text
Article_anonymization/
│
├── admin/ # Yönetici / editör paneli
├── hakem/ # Hakem paneli
├── user/  # Yazar / kullanıcı sayfaları
│
├── includes/ # Paylaşılan PHP yapılandırmaları ve yardımcıları
├── scripts/  # PDF anonimleştirme için Python betikleri
│
├── css/ # Stil dosyaları
├── js/  # JavaScript dosyaları
│
├── final_dosyalar/ # Oluşturulan çıktı PDF'leri (git'te yoksayılmalıdır)
│
├── index.php      # Giriş noktası
├── composer.json  # PHP bağımlılıkları
└── README.md
```

---

## ⚙️ Kurulum (Yerel Geliştirme)

### 1️⃣ Gereksinimler

- PHP **8.x**
- Composer
- Python **3.10+**
- Yerel sunucu (Apache veya PHP yerleşik sunucusu)

---

### 2️⃣ PHP Bağımlılıklarını Yükleyin

```bash
composer install
```

### 3️⃣ Python Ortamı (Anonimleştirme Betikleri Kullanılıyorsa)

```bash
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

---

### 4️⃣ Yapılandırma
`includes/` dizini içinde şunları yapılandırın:
- Veritabanı bağlantısı
- Yükleme yolları
- Çıktı yolları
- Anonimleştirme seçenekleri

⚠️ **Önemli:**
Şunları içeren dosyaları commit etmeyin:
- Veritabanı şifreleri
- API anahtarları
- Mutlak sistem yolları

---

### 5️⃣ Uygulamayı Çalıştırın
PHP yerleşik sunucusunu kullanarak:

```bash
php -S localhost:8000
```
Tarayıcıda açın: `http://localhost:8000`

---

## 🔐 Güvenlik Notları
- Yüklenen dosyalar doğrulanmalıdır (sadece PDF)
- `final_dosyalar/` içinde oluşturulan dosyalar commit edilmemelidir
- Hassas yapılandırma dosyaları `.gitignore` aracılığıyla hariç tutulmalıdır

---

## 🔄 İş Akışına Genel Bakış
1. Yazar makaleyi yükler
2. Yönetici anonimleştirme kurallarını yapılandırır
3. PDF anonimleştirme Python betikleri aracılığıyla uygulanır
4. Anonimleştirilmiş makale hakemlere atanır
5. Hakem makaleyi değerlendirir
6. Nihai PDF oluşturulur ve saklanır

---

## 📜 Lisans
Bu proje MIT Lisansı altında yayınlanmıştır.

---

## 👩‍💻 Yazar
**Arzu Selda Avcı**  
Bilgisayar Mühendisliği
