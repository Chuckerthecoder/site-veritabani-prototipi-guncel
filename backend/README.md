# Site Prototipi Backend API

Bu klasor, mevcut SQL Server veritabani icin hazirlanmis ASP.NET Core Web API katmanidir.

## Kullanilan Teknolojiler

- ASP.NET Core Web API (.NET 8)
- Dapper
- SQL Server
- JWT Bearer Authentication
- BCrypt sifre hashleme
- Swagger/OpenAPI

## Kurulum

1. SQL Server'da `siteprototip--update7.sql` dosyasini calistirin.
2. `backend/SitePrototipi.Api/appsettings.json` icindeki `DefaultConnection` degerini kendi SQL Server ayariniza gore duzenleyin.
3. `Jwt:Key` degerini canli ortamda uzun ve gizli bir anahtar ile degistirin.
4. Terminalde API klasorune girin:

```powershell
cd backend/SitePrototipi.Api
dotnet restore
dotnet run
```

5. Swagger arayuzu:

```text
https://localhost:5001/swagger
```

Port Visual Studio veya `dotnet run` ayarina gore degisebilir.

## Endpointler

- `POST /api/auth/register`: Musteri kaydi yapar ve JWT token dondurur.
- `POST /api/auth/login`: Mail ve sifre ile giris yapar, JWT token dondurur.
- `GET /api/products`: Urunleri listeler. `categoryId` ve `search` query parametrelerini destekler.
- `GET /api/products/{id}`: Tek urun detayini getirir.
- `POST /api/orders`: Giris yapmis kullanici icin siparis olusturur. `sp_SiparisOlustur` stored procedure'unu cagirir.
- `GET /api/orders/me`: Giris yapmis kullanicinin siparislerini listeler.
- `GET /api/admin/stats/monthly-revenue`: Admin icin aylik ciro istatistiklerini getirir.
- `GET /api/admin/stats/top-products`: Admin icin en cok satan urunleri getirir.

## Auth Notu

`POST /api/orders` ve `GET /api/orders/me` icin `Authorization` header'i gereklidir:

```text
Authorization: Bearer <JWT_TOKEN>
```

## Admin Notu

Admin endpointleri JWT token icindeki mail adresini kontrol eder. Varsayilan admin mail adresi:

```text
admin@siteprototipi.com
```
