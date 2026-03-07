# Multimodal Duygu Tanıma (MER) — Ses (SER) + Görsel (FER) + Füzyon

Bu depo, **CREMA-D** veri seti üzerinde oluşturulmuş tam bir **Çok Modlu Duygu Tanıma (MER)** hattını içermektedir.

- **Ses modalitesi (SER)**: **iki protokol** ile eğitilmiş ve değerlendirilmiştir
  - Rastgele bölme (baz sürüm / iyimser)
  - Konuşmacıdan bağımsız (aktörden bağımsız, sızıntısız / gerçekçi)
- **Görsel modalite (FER)**: **CREMA-D videosu** kullanılarak yüz duygu tanıma
- **Füzyon**: ses + görsel tahminlerini birleştirir (geç füzyon / ağırlıklı stratejiler)
- **Demo**: herhangi bir eğitim kodunu **değiştirmeden** uçtan uca çıkarım demosu çalıştırmak için tek bir notebook

---

## Depo İçeriği

### 1) Ses Uzmanı (SER) — İki Değerlendirme Protokolü

#### `AUDIO_03_modeling_SER_random_split_v01.ipynb`
**Amaç:** **Rastgele eğitim/test bölmesi** ile ses duygu tanıma.  
**Neden var:** Potansiyel konuşmacı sızıntısı nedeniyle (aynı aktör hem eğitimde hem de testte görünebilir) **iyimser** olabilecek bir temel çizgi sağlar.  
**Kullanım alanı:** Hızlı kıyaslama, mantık kontrolleri ve konuşmacıdan bağımsız protokol ile karşılaştırma.

#### `AUDIO_03_modeling_SER_speaker_independent_v01.ipynb`
**Amaç:** **Konuşmacıdan/aktörden bağımsız bölme** ile ses duygu tanıma.  
**Neden önemli:** Eğitimdeki konuşmacıların testte **görünmemesini** sağlayarak sızıntıyı önler ve **daha gerçekçi** bir senaryoyu yansıtır.  
**Kullanım alanı:** Nihai SER değerlendirmesi ve akademik olarak tercih edilen raporlama.

---

### 2) Görsel Uzman (FER)

#### `VISUAL_01_modeling_FER_CREMA-D_video_v01.ipynb`
**Amaç:** **CREMA-D video karelerinden/yüzlerinden** yüz duygu tanıma.  

**İçerik:**
- Video/kare ön işleme araçları
- FER model eğitimi ve değerlendirmesi
- CREMA-D video bölme yönetim yardımcıları

---

### 3) Çok Modlu Füzyon (Ses + Görsel)

#### `FUSION_02_multimodal_audio_visual_final_v01.ipynb`
**Amaç:** Şunları yapan nihai çok modlu hat:
- Bir **ana bölme / manifest** oluşturur
- **Ses uzmanlarından** ve **görsel uzmanlardan** tahminleri yükler
- **Füzyon stratejilerini** uygular (örneğin, ağırlıklı geç füzyon)
- Nihai metrikleri ve analizi raporlar

**Not:** Bu notebook daha önce bir Hugging Face token'ı içeriyordu ve tamamen temizlendi.  
Bu depoda hiçbir gizli bilgi saklanmamaktadır.

---

### 4) Kod Gerektirmeyen Demo Notebook (Sadece Çalıştır)

#### `DEMO_00_multimodal_emotion_recognition_no_code_v01.ipynb`
**Amaç:** Hızlı uçtan uca çıkarım için minimal bir demo notebook.  

**Hedef:** Herhangi bir eğitim kodunu **düzenlemeden** tam MER hattını çalıştırmak.

**Beklenen kurulum:**
- Önceden eğitilmiş kontrol noktaları sabit yollarda mevcut olmalıdır
- CREMA-D ses/video yolları erişilebilir olmalıdır (örneğin Colab'da Google Drive)

---

### 5) Sunum

#### `PRESENTATION_multimodal_emotion_recognition_v01.pptx`
Şunları kapsayan proje sunumu:
- Problem tanımı
- SER / FER / Füzyon metodolojisi
- Deneysel protokoller
- Sonuçlar ve çıkarımlar

---

## Kontrol Noktaları ve Büyük Dosya Politikası

Eğitilmiş model kontrol noktaları genellikle GitHub için çok büyüktür.

**Önerilen dış yapı:**
```text
checkpoints/
├── best_wav2vec2_speaker_indep.pt
└── best_visual_model.keras
Eğer demo notebook'ları bu yollara atıfta bulunuyorsa, dosya isimlerini sabit tutun.
```

**Önerilen uygulama:**
- Kontrol noktalarını Google Drive veya Hugging Face Hub'da saklayın
- GitHub'da sadece kodları, notebook'ları ve görselleri tutun
- Kontrol noktalarını .gitignore aracılığıyla hariç tutun

Örnek .gitignore:
```gitignore
checkpoints/
*.pt
*.pth
*.keras
*.h5
```

---

## Nasıl Çalıştırılır

### Seçenek A — Google Colab (Demo İçin Önerilir)
1. Bu depoyu Colab'a kopyalayın veya yükleyin
2. Google Drive'ı bağlayın (Drive yollarını kullanıyorsanız)
3. Önceden eğitilmiş modelleri checkpoints/ altına yerleştirin
4. Çalıştırın: `DEMO_00_multimodal_emotion_recognition_no_code_v01.ipynb`

### Seçenek B — Yerel Çalıştırma
1. Gerekli bağımlılıkları yükleyin (PyTorch, Transformers, TensorFlow/Keras, OpenCV, vb.)
2. CREMA-D ses/video yollarının doğru olduğundan emin olun
3. Demo notebook'unu çalıştırın

---

## Neden İki SER Protokolü?
Bu depo, değerlendirme tasarımının etkisini göstermek için kasıtlı olarak her iki protokolü de içerir:
- Rastgele bölme, konuşmacı sızıntısı nedeniyle performansı şişirebilir.
- Konuşmacıdan bağımsız bölme daha zorludur ancak gerçekçidir ve akademik olarak tercih edilir.
Her ikisi de şeffaflık ve adil karşılaştırma için dahil edilmiştir.

---

## 👩‍💻 Yazar
**Arzu Selda Avcı**  
Bilgisayar Mühendisliği — Çok Modlu Derin Öğrenme / Duygu Tanıma
