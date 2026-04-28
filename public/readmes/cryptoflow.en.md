# CryptoFlow — Grain-128 AEAD & Xoodyak Visual Pipeline

A node-based web application where you can visually connect and execute lightweight cryptographic algorithms (Grain-128 AEAD v2 and Xoodyak AEAD/Hash).

---

## Features

- **Visual pipeline editor** — Add nodes via drag-and-drop using React Flow, connect outputs to inputs
- **Grain-128 AEAD v2** — C++ implementation called via DLL; encryption + 64-bit auth tag
- **Xoodyak AEAD** — Pure Python Cyclist/Xoodoo-12 implementation; encryption and decryption
- **Xoodyak Hash** — 256-bit output
- **NIST KAT verification** — 7 AEAD + 7 Hash vectors, one-click validation
- **Encrypt / Decrypt templates** — One-click ready pipeline setup
- **Animated Demo** — End-to-end encrypt→decrypt flow, step-by-step Xoodoo state visualization
- **Padding warning** — If Plaintext is under 128 bits, asks the user and adds zero-byte padding
- **HEX / Base64** output format selection

---

## Architecture

```
Kriptoquiz1-main/
├── backend/
│   └── api/
│       ├── main.py            # FastAPI — port 8000
│       ├── xoodyak_impl.py    # Xoodyak Cyclist/Xoodoo-12 (pure Python)
│       ├── server.py          # Flask — Grain-128 DLL bridge (port 5000)
│       ├── grain.dll          # Grain-128 AEAD v2 (C++ → Windows DLL)
│       └── x64/               # Source C++ files
└── frontend/
    ├── src/
    │   ├── App.tsx
    │   ├── hooks/useFlowStore.ts       # Pipeline execution logic
    │   ├── components/
    │   │   ├── nodes/                  # InputNode, KeyNode, Grain128Node, XoodyakNode, OutputNode
    │   │   ├── canvas/FlowCanvas.tsx
    │   │   ├── sidebar/Sidebar.tsx
    │   │   ├── kat/KatPanel.tsx        # NIST KAT panel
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

## Installation

### Requirements

| Tool | Version |
|------|-------|
| Node.js | ≥ 18 |
| Python | ≥ 3.10 |
| Windows | x64 (for grain.dll) |

### Backend

```bash
cd backend/api

# Dependencies
pip install fastapi uvicorn flask pydantic

# Start FastAPI server (Xoodyak + KAT)
uvicorn main:app --port 8000 --reload

# In a separate terminal: Grain-128 DLL bridge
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

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|----------|
| GET | `/api/v1/health` | Server health check |
| POST | `/api/v1/grain128aeadv2/encrypt` | Grain-128 encryption |
| POST | `/api/v1/grain128aeadv2/decrypt` | Grain-128 decryption |
| GET | `/api/v1/grain128aeadv2/parameters` | Algorithm parameters |
| POST | `/api/v1/xoodyak/encrypt` | Xoodyak encryption |
| POST | `/api/v1/xoodyak/decrypt` | Xoodyak decryption |
| GET | `/api/v1/xoodyak/parameters` | Algorithm parameters |
| GET | `/api/v1/xoodyak/kat` | NIST KAT vector verification |

### Xoodyak Encryption — Example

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

## Usage

### Quick Start — Template

Click on the **🔒 Encrypt Template** or **🔓 Decrypt Template** buttons in the Toolbar. All nodes and connections are set up automatically. Run the pipeline with **▶ Run**.

### Manual Pipeline

1. Drag a node from the left panel onto the canvas
2. Connect a node's output point to another node's input point
3. Fill in the required fields (plaintext, key, nonce…)
4. Press the **▶ Run** button

### KAT Verification

Click on the **🧪 KAT** button. NIST LWC vector results will be displayed in the AEAD and Hash tabs.

### Animated Demo

Click on the **🎬 Demo** button. A step-by-step encrypt → decrypt flow with static test vectors is shown, accompanied by a Xoodoo-12 state visualization.

---

## Algorithm Parameters

### Grain-128 AEAD v2

| Parameter | Value |
|-----------|-------|
| Key length | 128 bit (16 byte) |
| IV length | 96 bit (12 byte) |
| Tag length | 64 bit (8 byte) |
| Implementation | C++ DLL (grain.dll) |

### Xoodyak

| Parameter | Value |
|-----------|-------|
| Key length | 128 bit (16 byte) |
| Nonce length | 128 bit (16 byte) |
| Tag length | 128 bit (16 byte) |
| Permutation | Xoodoo-12 |
| Mode | Cyclist (AEAD + Hash) |
| Implementation | Pure Python |

---

## Technology Stack

**Frontend:** React 18, TypeScript, Vite, React Flow (@xyflow/react), Tailwind CSS, Lucide Icons

**Backend:** FastAPI, Uvicorn, Flask, Python ctypes (DLL bridge)

**Cryptography:** Grain-128 AEAD v2 (C++/DLL), Xoodyak/Xoodoo-12 (Python)

---

## Group A — Cryptography Project
