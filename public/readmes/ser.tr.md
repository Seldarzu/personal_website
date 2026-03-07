# Ses Tabanlı Duygu Tanıma (SER)

Bu depo, **CREMA-D veri seti** üzerinde yürütülen **sadece ses odaklı duygu tanıma deneylerini** içermektedir.  
Amaç, farklı **ses modelleme stratejilerini** ve **veri bölme protokollerini** sistematik olarak değerlendirmek ve daha sonra çok modlu bir duygu tanıma sistemine entegre edilebilecek tekrarlanabilir ses uzmanı modelleri sağlamaktır.

---

## 🎯 Proje Hedefleri
- Konuşma/ses sinyallerini kullanarak duygu tanıma gerçekleştirmek
- Farklı **veri bölme stratejilerini** karşılaştırmak (rastgele vs konuşmacıdan bağımsız)
- Hem **klasik özellik tabanlı** hem de **derin öğrenme tabanlı** ses modellerini değerlendirmek
- Sonuçları şeffaf ve tekrarlanabilir bir şekilde raporlamak

---

## 🧠 Ses Modelleme Yaklaşımları

Depo, iki ana ses modelleme paradigmasını araştırmaktadır:

### 1️⃣ Klasik Özellik Tabanlı Modeller (MFCC)
- Mel-Frekans Cepstral Katsayıları (MFCC)
- Temiz ve yorumlanabilir hatlar
- Güçlü temel çizgiler olarak ve nihai birleştirilmiş sonuçlar için kullanılır

### 2️⃣ Derin Öğrenme Tabanlı Modeller (Wav2Vec2)
- Önceden eğitilmiş kendi kendini denetleyen konuşma temsilleri
- Farklı konfigürasyonlarla ince ayar (fine-tuning)
- Eğitim stratejileri ve hiperparametrelerle kapsamlı deneyler

---

## 🔀 Veri Bölme Stratejileri

Duygu tanıma performansı üzerindeki etkilerini vurgulamak için kasıtlı olarak iki farklı değerlendirme protokolü dahil edilmiştir:

### 🔹 Konuşmacıdan Bağımsız Bölme (Speaker-Independent Split)
**`AUDIO_03_modeling_SER_speaker_independent_v01.ipynb`**

- Eğitim setinde görünen konuşmacıların test setinde **görünmemesini** sağlar
- Konuşmacı sızıntısını önler
- Daha gerçekçi ve zorlu bir değerlendirme senaryosu sunar
- **Akademik olarak tercih edilen** protokol olarak kabul edilir

---

### 🔹 Rastgele Bölme (Random Split)
**`AUDIO_03_modeling_SER_random_split_v01.ipynb`**

- Veri setini konuşmacı ayrımı gözetmeksizin rastgele böler
- Genellikle daha yüksek performans sonuçları verir
- **Karşılaştırma için bir temel çizgi** olarak dahil edilmiştir
- Konuşmacı sızıntısının raporlanan sonuçlar üzerindeki etkisini gösterir

Her iki yaklaşım da **metodolojik karşılaştırma ve şeffaf raporlama** için korunmuştur.

---

## 📂 Notebook Genel Bakış

### `AUDIO_00_raw_CREMA-D_dataset_sanity_v01.ipynb`
- CREMA-D veri setinin ilk incelemesi
- Ses örnekleri üzerinde mantık kontrolleri
- Erken aşama keşifçi özellik çıkarımı

---

### `AUDIO_03_modeling_SER_speaker_independent_v01.ipynb`
- Nihai konuşmacıdan bağımsız SER modeli
- Aktörden bağımsız eğitim/test bölmesi
- Gerçekçi değerlendirme için ana referans notebook'u

---

### `AUDIO_03_modeling_SER_random_split_v01.ipynb`
- Rastgele eğitim/test bölmesi ile SER modelleme
- Temel karşılaştırma notebook'u

---

### `AUDIO_04_experiments_CREMA-D_wav2vec2_gridsearch_v01.ipynb`
- Kapsamlı derin öğrenme deney notebook'u
- Wav2Vec2 tabanlı SER
- FAST vs FULL eğitim stratejileri
- Hiperparametre araştırması:
  - Çözülme derinliği (unfreeze depth)
  - Öğrenme oranları (başlık / gövde)
  - Maksimum ses süresi
  - SpecAugment konfigürasyonları

Bu notebook, ses derin öğrenme modelleri için **ana deneysel log** görevi görür.

---

### `AUDIO_05_final_audio_emotion_results_v01.ipynb`
- Nihai birleştirilmiş sonuçlar
- MFCC tabanlı ses duygu tanıma
- Temiz ve tekrarlanabilir değerlendirme hattı
- Nihai performans metrikleri ve analizi

---

## 📦 Model Kontrol Noktaları
GitHub dosya boyutu sınırlamaları nedeniyle, eğitilmiş model kontrol noktaları (`.pt` / `.pth`) bu depoya **dahil edilmemiştir**.

Model dosyaları istek üzerine sağlanabilir veya harici depolama yoluyla erişilebilir.

---

## 🔬 Veri Seti
- **CREMA-D (Crowd-sourced Emotional Multimodal Actors Dataset)**
- Bu depoda sadece **ses modalitesi** kullanılmaktadır

---

## 👩‍💻 Yazar
**Arzu Selda Avcı**  
Bilgisayar Mühendisliği — Derin Öğrenme / Ses Tabanlı Duygu Tanıma
