
---

# ❤️ Kalp Hastalığı Sınıflandırması

Klinik özellikler ve istatistiksel modelleme tekniklerini kullanarak kalp hastalığı riskini tahmin etmek için Makine Öğrenmesi hattı.

Bu proje, keşifçi analizi denetimli öğrenme ile birleştirerek **veri dağılım analizi, ön işleme ve sınıflandırma performans değerlendirmesine** odaklanmaktadır.

---

## 🧠 Projeye Genel Bakış

Bu projenin amacı, kardiyovasküler sağlık göstergelerini analiz etmek ve kalp hastalığının varlığını tanımlayabilen öngörücü bir model oluşturmaktır.

İş akışı şunları içerir:

✔️ Sayısal özellik dağılım analizi
✔️ Veri ön işleme ve özellik hazırlama
✔️ Lojistik Regresyon modelleme
✔️ Karışıklık matrisi kullanarak performans değerlendirmesi

---

## 📂 Depo Yapısı

```
heart_disease_classification/
│
├── heart_disase_classification.ipynb
│
│
└── README.md
```

---

## 📊 Önemli Görsel Analizler

### 📈 Özellik Dağılımları

Öngörücü modelleri eğitmeden önce tıbbi özelliklerin dağılımını anlamak kritiktir.

<p align="center">
  <img src="/assets/projects/heart-disease/heart_numeric_distributions.png" width="850">
</p>

**Gözlemlenen Kalıplar:**

* Yaş ve Maksimum Kalp Hızı normale yakın dağılımlar izlemektedir.
* Kolesterol daha geniş bir varyansı ve potansiyel uç değerleri göstermektedir.
* Oldpeak yoğun bir şekilde sağa çarpıktır, bu da potansiyel ölçeklendirme hususlarını göstermektedir.

---

## 🤖 Model Değerlendirmesi — Lojistik Regresyon

Aşağıdaki karışıklık matrisi, temel sınıflandırma modelinin performansını göstermektedir.

<p align="center">
  <img src="/assets/projects/heart-disease/logistic_regression_confusion_matrix.png" width="450">
</p>

**Yorumlama:**

* Model, pozitif kalp hastalığı vakalarının güçlü bir kısmını doğru bir şekilde tanımlamaktadır.
* Bazı yanlış pozitifler ve yanlış negatifler kalmaktadır, bu da gelişmiş modellerle iyileştirme alanı olduğunu göstermektedir.

---

## 🛠️ Teknoloji Yığını

* Python
* Pandas
* NumPy
* Matplotlib
* Seaborn
* Scikit-learn
* Jupyter Notebook

---

## 🚀 Nasıl Çalıştırılır

```bash
git clone https://github.com/your-username/heart_disease_classification.git
cd heart_disease_classification
```

Bağımlılıkları yükleyin:

```bash
pip install pandas numpy matplotlib seaborn scikit-learn
```

Çalıştırın:

```
heart_disase_classification.ipynb
```

---

## 📈 Gelecekteki İyileştirmeler

* Özellik ölçeklendirme deneyleri
* Hiperparametre ayarlama
* Ağaç tabanlı modeller (Random Forest / XGBoost)
* ROC-AUC ve Keskinlik-Duyarlılık analizi

---

## 👩‍💻 Yazar

**Arzu Selda Avcı**  
Bilgisayar Mühendisliği — Son Sınıf  
Veri Bilimi ve Yapay Zeka Meraklısı
