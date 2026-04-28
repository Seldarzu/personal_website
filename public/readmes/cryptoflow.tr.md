# KriptoFlow — Grain-128 AEAD & Xoodyak Görsel Pipeline

Hafif şifreleme algoritmalarını (Grain-128 AEAD v2 ve Xoodyak AEAD/Hash) görsel olarak bağlayıp çalıştırabileceğiniz, node-tabanlı bir web uygulaması.

---

## Özellikler

- **Görsel pipeline editörü** — React Flow ile düğümleri sürükle-bırak ile ekle, çıkışları girişlere bağla
- **Grain-128 AEAD v2** — C++ implementasyonu DLL üzerinden çağrılır; şifreleme + 64-bit auth tag
- **Xoodyak AEAD** — Pure Python Cyclist/Xoodoo-12 implementasyonu; şifreleme ve şifre çözme
- **Xoodyak Hash** — 256-bit çıktı
- **NIST KAT doğrulama** — 7 AEAD + 7 Hash vektörü, tek tıkla kontrol
- **Şifrele / Çöz şablonları** — Tek tıkla hazır pipeline kurulumu
- **Animasyonlu Demo** — Uçtan uca encrypt→decrypt akışı, adım adım Xoodoo state görselleştirmesi
- **Padding uyarısı** — Plaintext 128 bitin altında ise kullanıcıya sorarak sıfır-bayt padding ekler
- **HEX / Base64** çıktı formatı seçimi

---

## Mimari

```
Kriptoquiz1-main/
├── backend/
│   └── api/
│       ├── main.py            # FastAPI — port 8000
│       ├── xoodyak_impl.py    # Xoodyak Cyclist/Xoodoo-12 (pure Python)
│       ├── server.py          # Flask — Grain-128 DLL köprüsü (port 5000)
│       ├── grain.dll          # Grain-128 AEAD v2 (C++ → Windows DLL)
│       └── x64/               # Kaynak C++ dosyaları
└── frontend/
    ├── src/
    │   ├── App.tsx
    │   ├── hooks/useFlowStore.ts       # Pipeline çalıştırma mantığı
    │   ├── components/
    │   │   ├── nodes/                  # InputNode, KeyNode, Grain128Node, XoodyakNode, OutputNode
    │   │   ├── canvas/FlowCanvas.tsx
    │   │   ├── sidebar/Sidebar.tsx
    │   │   ├── kat/KatPanel.tsx        # NIST KAT paneli
    │   │   └── animation/AnimationPanel.tsx
    │   ├── api/
    │   │   ├── grain128api.ts
    │   │   └── xoodyakapi.ts
    │   └── crypto/
    │       ├── grain128.ts
    │       └── utils.ts
    └── vite.config.ts                  # /api → http://127.0.0.1:8000 proxy
```

---

## Kurulum

### Gereksinimler

| Araç | Sürüm |
|------|-------|
| Node.js | ≥ 18 |
| Python | ≥ 3.10 |
| Windows | x64 (grain.dll için) |

### Backend

```bash
cd backend/api

# Bağımlılıklar
pip install fastapi uvicorn flask pydantic

# FastAPI sunucusunu başlat (Xoodyak + KAT)
uvicorn main:app --port 8000 --reload

# Ayrı terminalde: Grain-128 DLL köprüsü
python server.py
```

### Frontend

```bash
cd frontend

npm install
npm run dev
# → http://localhost:5173
```

---

## API Endpointleri

| Method | Endpoint | Açıklama |
|--------|----------|----------|
| GET | `/api/v1/health` | Sunucu sağlık kontrolü |
| POST | `/api/v1/grain128aeadv2/encrypt` | Grain-128 şifreleme |
| POST | `/api/v1/grain128aeadv2/decrypt` | Grain-128 şifre çözme |
| GET | `/api/v1/grain128aeadv2/parameters` | Algoritma parametreleri |
| POST | `/api/v1/xoodyak/encrypt` | Xoodyak şifreleme |
| POST | `/api/v1/xoodyak/decrypt` | Xoodyak şifre çözme |
| GET | `/api/v1/xoodyak/parameters` | Algoritma parametreleri |
| GET | `/api/v1/xoodyak/kat` | NIST KAT vektör doğrulama |

### Xoodyak Şifreleme — Örnek

```json
POST /api/v1/xoodyak/encrypt
{
  "key":       "000102030405060708090a0b0c0d0e0f",
  "nonce":     "000102030405060708090a0b0c0d0e0f",
  "plaintext": "48656c6c6f20576f726c64",
  "ad":        ""
}
```

```json
{
  "ciphertext": "...",
  "tag":        "...",
  "nist_output": "..."
}
```

---

## Kullanım

### Hızlı Başlangıç — Şablon

Toolbar'daki **🔒 Şifrele Şablonu** veya **🔓 Çöz Şablonu** butonlarına tıklayın. Tüm node'lar ve bağlantılar otomatik kurulur. **▶ Run** ile pipeline'ı çalıştırın.

### Manuel Pipeline

1. Sol panelden bir node'u canvas'a sürükleyin
2. Node çıkış noktasını başka bir node'un giriş noktasına bağlayın
3. Gerekli alanları doldurun (plaintext, key, nonce…)
4. **▶ Run** butonuna basın

### KAT Doğrulama

**🧪 KAT** butonuna tıklayın. AEAD ve Hash sekmelerinde NIST LWC vektör sonuçları görünür.

### Animasyonlu Demo

**🎬 Demo** butonuna tıklayın. Sabit test vektörleriyle adım adım encrypt → decrypt akışı, Xoodoo-12 state görselleştirmesi ile gösterilir.

---

## Algoritma Parametreleri

### Grain-128 AEAD v2

| Parametre | Değer |
|-----------|-------|
| Anahtar uzunluğu | 128 bit (16 byte) |
| IV uzunluğu | 96 bit (12 byte) |
| Tag uzunluğu | 64 bit (8 byte) |
| Implementasyon | C++ DLL (grain.dll) |

### Xoodyak

| Parametre | Değer |
|-----------|-------|
| Anahtar uzunluğu | 128 bit (16 byte) |
| Nonce uzunluğu | 128 bit (16 byte) |
| Tag uzunluğu | 128 bit (16 byte) |
| Permütasyon | Xoodoo-12 |
| Mod | Cyclist (AEAD + Hash) |
| Implementasyon | Pure Python |

---

## Teknoloji Yığını

**Frontend:** React 18, TypeScript, Vite, React Flow (@xyflow/react), Tailwind CSS, Lucide Icons

**Backend:** FastAPI, Uvicorn, Flask, Python ctypes (DLL köprüsü)

**Kriptografi:** Grain-128 AEAD v2 (C++/DLL), Xoodyak/Xoodoo-12 (Python)

---

## Grup A — Kriptografi Projesi
