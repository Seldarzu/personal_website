# 🎮 Oyun Terk (Churn) ve Oyuncu Davranışı Analizi

Mobil bir bulmaca oyununda oyuncu ilerlemesi ve terk etme davranışına odaklanan bir veri analizi vaka çalışması.

---

## 📖 Proje Hakkında

Bu proje, mobil bir puzzle oyunundaki oyuncu ilerleme ve terk etme (churn) davranışlarını analiz etmektedir.

Amaç, zorlayıcı seviyeleri belirleyerek oyuncu kaybını azaltmaya yardımcı olmaktır.

⚠️ **Not:**  
Bu çalışma kapalı bir case study kapsamında yapılmıştır. Veri seti gizlidir ve paylaşılmamaktadır.

---

## ✨ Özellikler

- ✔️ Level bazlı churn analizi  
- ✔️ Seans dağılımı analizi  
- ✔️ iOS & Android karşılaştırması  
- ✔️ İstatistiksel testler  
- ✔️ Veri görselleştirme  
- ✔️ Ürün önerileri  

---

## 🛠️ Kullanılan Teknolojiler

- Python 3  
- Pandas  
- NumPy  
- Matplotlib  
- SciPy  
- Jupyter Notebook  

---

## 📂 Proje Yapısı

```text
game-churn-analysis/
│
├── assets/
│   ├── churn_rate_by_level.png
│   ├── level23_ios_android_completion.png
│   └── session_disturbiton.png
│
├── game_churn_analysis.ipynb
├── case_study.ipynb
└── README.md
```

---

## 📊 Grafikler

#### Level Bazlı Churn
![Churn](/assets/projects/game-churn/churn_rate_by_level.png)

#### Level 23 Platform Karşılaştırması
![Platform](/assets/projects/game-churn/level23_ios_android_completion.png)

#### Seans Dağılımı
![Seans](/assets/projects/game-churn/session_disturbiton.png)

---

## 📈 Temel Bulgular

- En yüksek churn: 50, 47, 40, 30, 20  
- Ortalama seans: ~5 level  
- iOS kullanıcıları daha başarılı  
- İleri seviyelerde yorgunluk var  

---

## 📑 İstatistiksel Analiz (Task 4)

Level 23 için t-test uygulanmıştır.

- p-value < 0.05  
- Anlamlı fark vardır  

Cihaz türü performansı etkilemektedir.

---

## ✅ Öneriler (Task 5)

#### Öncelikli Seviyeler: 50 & 47

**Level 50**
- En yüksek terk oranı
- Yüksek zorluk

Öneriler:
- Hamle sayısı artırılmalı  
- Mekanikler sadeleştirilmeli  
- İpucu eklenmeli  

**Level 47**
- Karmaşık hedefler

Öneriler:
- Tutorial eklenmeli  
- Dengeleme yapılmalı  

---

## 🚀 Çalıştırma

```bash
git clone https://github.com/kullaniciadi/game-churn-analysis.git
jupyter notebook
```

⚠️ Veri seti paylaşılmamaktadır.

---

## 📄 Lisans
Eğitim ve portföy amaçlıdır.

---

## 👩‍💻 Yazar
**Arzu Selda Avcı**
