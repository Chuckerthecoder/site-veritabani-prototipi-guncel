# Site Veritabani Prototipi

Full stack e-commerce prototype built from a SQL Server database project. The project now includes a SQL Server database layer, an ASP.NET Core Web API backend, and a React + Tailwind CSS frontend.

SQL Server veritabani projesinden gelistirilmis full stack e-ticaret prototipi. Projede SQL Server veritabani katmani, ASP.NET Core Web API backend ve React + Tailwind CSS frontend bulunur.

## Project Structure / Proje Yapisi

```text
.
├── backend/
│   └── SitePrototipi.Api/
├── frontend/
├── database/
│   └── siteprototip--update7.sql
├── docs/
│   └── DEPLOYMENT.md
└── README.md
```

## Features / Ozellikler

- Product listing and product detail pages
- Cart and authenticated order creation
- Customer registration and login with JWT
- Password hashing with BCrypt
- Dapper-based SQL Server data access
- Stored procedure based order creation
- Stock update trigger on order detail insert
- Admin dashboard with monthly revenue and top-selling product charts

- Urun listeleme ve urun detay ekranlari
- Sepet ve giris yapmis kullanici icin siparis olusturma
- JWT ile musteri kayit/giris sistemi
- BCrypt ile sifre hashleme
- Dapper ile SQL Server veri erisimi
- Stored procedure ile siparis olusturma
- Siparis detayi eklendiginde stok dusuren trigger
- Aylik ciro ve en cok satan urun grafiklerini iceren admin paneli

## Tech Stack / Teknolojiler

- Database: SQL Server
- Backend: ASP.NET Core Web API, Dapper, JWT Bearer, BCrypt
- Frontend: React, Vite, Tailwind CSS, Axios, Recharts

## ER Diagram / ER Diyagrami

```mermaid
erDiagram
    KATEGORI ||--o{ URUN : contains
    SATICI ||--o{ URUN : sells
    MUSTERI ||--o{ SIPARIS : places
    SIPARIS ||--o{ SIPARIS_DETAY : includes
    URUN ||--o{ SIPARIS_DETAY : ordered_as

    KATEGORI {
        int kategoriID PK
        nvarchar kategoriAdi
    }

    SATICI {
        int saticiID PK
        nvarchar saticiAdi
        nvarchar saticiAdres
        nvarchar sifreHash
    }

    MUSTERI {
        int musteriID PK
        nvarchar ad
        nvarchar soyad
        nvarchar mail UK
        nvarchar sifreHash
        nvarchar sehir
        datetime kayitTarihi
    }

    URUN {
        int urunID PK
        nvarchar urunAdi
        money urunFiyat
        smallint urunStok
        int kategoriID FK
        int saticiID FK
    }

    SIPARIS {
        int siparisID PK
        int musteriID FK
        datetime siparisTarihi
        money toplamTutar
        nvarchar odemeTuru
    }

    SIPARIS_DETAY {
        int id PK
        int siparisID FK
        int urunID FK
        smallint adet
        money fiyat
    }
```

## Installation in English

### 1. Database

1. Open SQL Server Management Studio or Azure Data Studio.
2. Run `database/siteprototip--update7.sql`.
3. Confirm that the `site_prototipi` database is created.

### 2. Backend

1. Install .NET 8 SDK.
2. Open `backend/SitePrototipi.Api/appsettings.json`.
3. Update `ConnectionStrings:DefaultConnection` for your SQL Server.
4. Replace `Jwt:Key` with a long private secret.
5. Run:

```powershell
cd backend/SitePrototipi.Api
dotnet restore
dotnet run
```

Swagger will be available at the URL printed by the terminal, usually:

```text
https://localhost:5001/swagger
```

### 3. Frontend

1. Install Node.js LTS.
2. Create `.env` from `.env.example`.
3. Set `VITE_API_URL` to the backend URL.
4. Run:

```powershell
cd frontend
npm install
copy .env.example .env
npm run dev
```

## Turkish Installation / Turkce Kurulum

### 1. Veritabani

1. SQL Server Management Studio veya Azure Data Studio acin.
2. `database/siteprototip--update7.sql` dosyasini calistirin.
3. `site_prototipi` veritabaninin olustugunu kontrol edin.

### 2. Backend

1. .NET 8 SDK kurun.
2. `backend/SitePrototipi.Api/appsettings.json` dosyasini acin.
3. `ConnectionStrings:DefaultConnection` alanini kendi SQL Server bilginize gore guncelleyin.
4. `Jwt:Key` degerini uzun ve gizli bir anahtar ile degistirin.
5. Calistirin:

```powershell
cd backend/SitePrototipi.Api
dotnet restore
dotnet run
```

Swagger terminalde gorunen adreste acilir. Genellikle:

```text
https://localhost:5001/swagger
```

### 3. Frontend

1. Node.js LTS kurun.
2. `.env.example` dosyasindan `.env` olusturun.
3. `VITE_API_URL` degerini backend adresi yapin.
4. Calistirin:

```powershell
cd frontend
npm install
copy .env.example .env
npm run dev
```

## Main API Endpoints / Temel API Uclari

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/products`
- `GET /api/products/{id}`
- `POST /api/orders`
- `GET /api/orders/me`
- `GET /api/admin/stats/monthly-revenue`
- `GET /api/admin/stats/top-products`

## Admin Access / Admin Girisi

The demo admin email is:

```text
admin@siteprototipi.com
```

Bu mail adresiyle kayit olup giris yapildiginda frontend admin menusu gorunur. Backend admin istatistik endpointleri de JWT icindeki mail adresini kontrol eder.

## Deployment / Yayinlama

Deployment instructions are documented in:

```text
docs/DEPLOYMENT.md
```

Yayinlama adimlari `docs/DEPLOYMENT.md` dosyasinda anlatilmistir.
