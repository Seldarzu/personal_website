# İK Analitiği – Çalışan Bağlılığı ve Performans Öngörüsü (Veri Madenciliği Projesi)

## 📌 Projeye Genel Bakış
Bu depo, şu konulara odaklanan kapsamlı bir **Veri Madenciliği ve Makine Öğrenmesi projesi** içermektedir:

- **Çalışanların şirketten ayrılıp ayrılmayacağını tahmin etme (İşten Ayrılma Öngörüsü)**
- **Çalışan performans kalıplarını analiz etme**
- **İstenmeyen işten ayrılmalara katkıda bulunan temel faktörleri belirleme**

Proje, veri keşfinden nihai öngörücü modelleme ve değerlendirmeye kadar **iteratif ve analitik bir iş akışı** izleyerek bir **Veri Madenciliği dersi** kapsamında geliştirilmiştir.

---

## 🎯 Proje Hedefleri
- Çalışan davranışlarını ve performansını anlamak için İK verilerini analiz etmek
- Klasik makine öğrenmesi modellerini kullanarak çalışan işten ayrılmalarını tahmin etmek
- Tutarlı değerlendirme metrikleri kullanarak birden fazla modelleme yaklaşımını karşılaştırmak
- Özellik mühendisliği ve iteratif model optimizasyonu gerçekleştirmek
- Akademik değerlendirmeye uygun, yorumlanabilir ve tekrarlanabilir sonuçlar sağlamak

---

## 🧠 Metodoloji
Proje yapılandırılmış bir veri madenciliği hattını takip eder:

1. **Ham Veri İncelemesi ve Mantık Kontrolleri**
2. **Keşifçi Veri Analizi (EDA)**
3. **Veri Temizleme ve Ön İşleme**
4. **Özellik Mühendisliği**
5. **Temel Modelleme**
6. **İteratif Hiperparametre Ayarlama**
7. **Nihai Değerlendirme ve Raporlama**

Tüm deneyler, net bir sorumluluk ayrımı ile Jupyter Notebook'larda uygulanmıştır.

---

## 📂 Notebook Açıklamaları

### 🔹 Ham Veri ve EDA
- `HR01_00_raw_sanity_check_v01.ipynb`  
  İlk veri yükleme ve temel mantık kontrolleri.

- `HR01_00_raw_load_performance_attrition_v01.ipynb`  
  İK performansı ve işten ayrılma ile ilgili veri setlerinin yüklenmesi.

- `HR01_01_eda_quick_overview_v01.ipynb`  
  Üst seviye keşifçi veri analizi.

- `HR01_01_eda_attrition_patterns_alt_v01.ipynb`  
  İşten ayrılma ile ilgili kalıplara odaklanan derinlemesine EDA.

---

### 🔹 Temizleme ve Özellik Mühendisliği
- `HR01_02_cleaning_preprocess_v01.ipynb`  
  Veri temizleme, kodlama ve ön işleme hattı.

- `HR01_03_features_pipeline_v01.ipynb`  
  Özellik mühendisliği ve dönüşüm adımları.

- `HR02_02_features_regrettable_recipes_v01.ipynb`  
  İstenmeyen işten ayrılma analizi için özel olarak tasarlanmış özellik tarifleri.

---

### 🔹 Modelleme ve Değerlendirme
- ⭐ `HR01_04_modeling_course_submission_v01.ipynb`  
  **Ana ders teslim notebook'u.**  
  Temel makine öğrenmesi modellerini ve değerlendirme sonuçlarını içerir.

- `HR02_04_modeling_regrettable_full_experiments_v01.ipynb`  
  İstenmeyen işten ayrılma öngörüsü için genişletilmiş modelleme deneyleri.

---

### 🔹 Optimizasyon ve Nihai Raporlar
- `HR01_05_tuning_iterative_model_search_v01.ipynb`  
  İteratif hiperparametre ayarlama ve model karşılaştırması.

- `HR01_07_report_final_pipeline_v01.ipynb`  
  Birleştirilmiş sonuçlarla nihai uçtan uca hat.

- `HR01_07_report_final_pipeline_backup_v01.ipynb`  
  Nihai hattın yedek versiyonu.

- `HR01_07_report_final_sanity_checks_v01.ipynb`  
  Nihai doğrulama ve mantık kontrolleri.

- `HR02_07_report_regrettable_clean_results_v01.ipynb`  
  İstenmeyen işten ayrılma analizi için temiz ve yorumlanabilir nihai sonuçlar.

---

## 🧪 Kullanılan Modeller ve Teknikler
- Lojistik Regresyon
- Karar Ağaçları
- Random Forest
- Gradient Boosting
- Özellik Kodlama ve Ölçeklendirme
- Çapraz Doğrulama
- Değerlendirme Metrikleri: Doğruluk, Keskinlik, Duyarlılık, F1-skoru, Karışıklık Matrisi

---

## 🏁 Son Notlar
- Notebook'lar, projenin gelişim sürecini yansıtacak şekilde **kronolojik olarak sıralanmıştır**.
- Depo; **şeffaf, tekrarlanabilir ve akademik olarak sağlam** olacak şekilde tasarlanmıştır.
- Değerlendirme amaçlı ana notebook net bir şekilde işaretlenmiştir.

---

## 👩‍💻 Yazar
**Arzu Selda Avcı**  
Bilgisayar Mühendisliği – Veri Madenciliği Projesi
