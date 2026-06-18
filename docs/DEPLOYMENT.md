# Deployment Guide / Yayinlama Rehberi

This guide explains how to publish the database, backend, and frontend.

Bu rehber veritabani, backend ve frontend katmanlarini canliya almayi anlatir.

## 1. GitHub Version Control / GitHub Versiyon Kontrolu

### English

1. Create a new GitHub repository.
2. Keep the project layered:
   - `database/`: SQL Server schema, stored procedures, triggers, seed data
   - `backend/`: ASP.NET Core Web API
   - `frontend/`: React application
   - `docs/`: deployment and documentation files
3. From the project root, run:

```powershell
git init
git add .
git commit -m "Build full stack ecommerce prototype"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

### Turkce

1. GitHub'da yeni bir repository olusturun.
2. Projeyi katmanli tutun:
   - `database/`: SQL Server semasi, stored procedure, trigger ve ornek veriler
   - `backend/`: ASP.NET Core Web API
   - `frontend/`: React uygulamasi
   - `docs/`: yayinlama ve dokumantasyon dosyalari
3. Proje kokunde calistirin:

```powershell
git init
git add .
git commit -m "Build full stack ecommerce prototype"
git branch -M main
git remote add origin https://github.com/KULLANICI_ADI/REPO_ADI.git
git push -u origin main
```

## 2. Database Deployment / Veritabani Yayinlama

### Option A: Azure SQL Database

1. Create an Azure SQL Database.
2. Open firewall access for your own IP and backend hosting provider.
3. Use Azure Data Studio or SQL Server Management Studio.
4. Connect to Azure SQL.
5. Run `database/siteprototip--update7.sql`.
6. Copy the Azure SQL connection string.
7. Use it in backend environment variables.

### Option B: SmarterASP.net SQL Server

1. Create a SmarterASP.net hosting account.
2. Create a SQL Server database from the control panel.
3. Open the SQL publishing/query tool or connect with SSMS.
4. Run `database/siteprototip--update7.sql`.
5. Copy the database connection string.
6. Use it in backend environment variables.

## 3. Backend Deployment / Backend Yayinlama

### Option A: Azure App Service

1. Create an Azure App Service for .NET 8.
2. Connect the App Service to the GitHub repository.
3. Set build path to:

```text
backend/SitePrototipi.Api
```

4. Add application settings:

```text
ConnectionStrings__DefaultConnection=<YOUR_SQL_CONNECTION_STRING>
Jwt__Issuer=SitePrototipi.Api
Jwt__Audience=SitePrototipi.Client
Jwt__Key=<LONG_SECRET_KEY>
Jwt__ExpirationMinutes=120
Cors__AllowedOrigins__0=https://YOUR_FRONTEND_DOMAIN
```

5. Deploy and open `/swagger`.

### Option B: Render

Render is easiest when the backend has Docker support. If you choose Render, add a Dockerfile for the API or use Render's native .NET deployment if available in your account.

Recommended Dockerfile path:

```text
backend/SitePrototipi.Api/Dockerfile
```

Required environment variables:

```text
ConnectionStrings__DefaultConnection
Jwt__Issuer
Jwt__Audience
Jwt__Key
Jwt__ExpirationMinutes
Cors__AllowedOrigins__0
```

## 4. Frontend Deployment / Frontend Yayinlama

### Option A: Vercel

1. Import the GitHub repository in Vercel.
2. Set root directory:

```text
frontend
```

3. Set build command:

```text
npm run build
```

4. Set output directory:

```text
dist
```

5. Add environment variable:

```text
VITE_API_URL=https://YOUR_BACKEND_DOMAIN
```

6. Deploy.

### Option B: Netlify

1. Import the GitHub repository in Netlify.
2. Set base directory:

```text
frontend
```

3. Set build command:

```text
npm run build
```

4. Set publish directory:

```text
frontend/dist
```

5. Add environment variable:

```text
VITE_API_URL=https://YOUR_BACKEND_DOMAIN
```

6. Deploy.

## 5. Backend CORS Update / Backend CORS Guncellemesi

After deploying the frontend, add the frontend domain to the backend CORS configuration.

Frontend yayinlandiktan sonra frontend domainini backend CORS konfigurasyonuna ekleyin.

Example:

```text
Cors__AllowedOrigins__0=https://your-vercel-app.vercel.app
Cors__AllowedOrigins__1=https://your-netlify-app.netlify.app
```

## 6. Production Checklist / Canli Ortam Kontrol Listesi

- Database script is executed on the cloud SQL server.
- Backend connection string points to the cloud database.
- `Jwt:Key` is changed and kept secret.
- Frontend `VITE_API_URL` points to the deployed backend.
- Backend CORS allows the deployed frontend domain.
- Swagger or health endpoint opens successfully.
- Product list loads on the frontend.
- Login/register works.
- Authenticated order creation works.
- Admin dashboard charts load for `admin@siteprototipi.com`.
