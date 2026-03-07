# Traffic Insurance

[![Java](https://img.shields.io/badge/Java-21-red?logo=openjdk&logoColor=white)](https://adoptium.net/)  
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.x-brightgreen?logo=springboot)](https://spring.io/projects/spring-boot)  
[![React](https://img.shields.io/badge/React-18-blue?logo=react)](https://react.dev/)  
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript)](https://www.typescriptlang.org/)  
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?logo=postgresql)](https://www.postgresql.org/)  
[![Flyway](https://img.shields.io/badge/Flyway-migrations-cc0000?logo=flyway)](https://flywaydb.org/)  
[![Swagger](https://img.shields.io/badge/Swagger-UI-green?logo=swagger)](https://swagger.io/)  

> Modern, ölçeklenebilir ve test odaklı bir **trafik sigortası teklif & poliçeleştirme** platformu.  
> Acenteler; müşteri–araç–sürücü bilgilerini girer, **şirket bazlı fiyat karşılaştırması** görür ve seçtiği teklifi **tek tıkla poliçeye dönüştürür**.  

---

### Ekran Görüntüleri  

| Analitik Dashboard | Poliçe Yönetimi |
|--------------------|-----------------|
| ![Analitik](/assets/projects/traffic-insurance/Analitik.png) | ![Poliçe](/assets/projects/traffic-insurance/Poliçe.png) |

| Sigorta Karşılaştırma | Yeni Teklif Formu |
|------------------------|-------------------|
| ![Sigorta Karşılaştırma](/assets/projects/traffic-insurance/sigorta_karşılaştırma.png) | ![Yeni Teklif](/assets/projects/traffic-insurance/Yeni_sigorta_teklifi.png) |

---

### Mimari

```mermaid
flowchart LR
    U[User] --> FE["Frontend (React + TS)"]
    FE -->|REST API| BE["Spring Boot Controllers"]
    BE --> S["Service Layer"]
    S --> R["Repositories"]
    R --> DB[(PostgreSQL)]
    DB --> MIG["Flyway Migrations"]
```

---

### Kurulum

#### Gereksinimler

* Java 21
* Node 18+
* PostgreSQL 16

#### Veritabanı (Docker ile)

```bash
docker run --name trafik_pg \
  -e POSTGRES_DB=teklif_db \
  -e POSTGRES_USER=<your-username> \
  -e POSTGRES_PASSWORD=<your-password> \
  -p 5432:5432 -d postgres:16
```

---

### Çalıştırma

#### Backend

```bash
cd teklif-api
./gradlew bootRun
# Swagger UI: http://localhost:8080/swagger-ui.html
```

#### Frontend

```bash
cd frontend/project
npm install
npm run dev
# http://localhost:5173
```

---

### Örnek API’ler

| Method | Path                       | Açıklama                  |
| ------ | -------------------------- | ------------------------- |
| `POST` | `/api/quotes`              | Teklif oluştur            |
| `POST` | `/api/policies/from-quote` | Teklifi poliçeye dönüştür |
| `GET`  | `/api/analytics/overview`  | Genel analitik özet       |
| `GET`  | `/api/customers/{id}`      | Müşteri detayı            |

---

### Test & Kalite

* Unit Tests (Mockito)
* WebMvc Tests (Controller)
* DataJpa Tests (Repository)
* Smoke/E2E (Temel iş akışları)

Coverage:

```bash
cd teklif-api
./gradlew test jacocoTestReport
```

---

### Performans

* N+1 query optimizasyonu
* 5dk bellek cache (analytics)
* PostgreSQL indeksleme
* Ortalama p95 yanıt süresi < 400ms

---

### Yol Haritası

- [ ] JWT tabanlı kimlik doğrulama  
- [ ] Redis cache + Rate limiting  
- [ ] Kafka ile asenkron bildirimler  
- [ ] OpenTelemetry ile dağıtık tracing  

---

### Katkı

1. Fork + yeni branch aç (`feature/...`)
2. Kod stilini koru, testleri çalıştır
3. PR açıklamasında DTO/enum değişikliklerini belirt

---