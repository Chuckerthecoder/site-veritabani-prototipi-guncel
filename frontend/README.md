# Site Prototipi Frontend

React + Tailwind CSS ile hazirlanmis musteri arayuzu ve admin panelidir.

## Kurulum

```powershell
cd frontend
npm install
copy .env.example .env
npm run dev
```

`.env` dosyasindaki `VITE_API_URL` degeri backend adresiniz ile ayni olmalidir:

```text
VITE_API_URL=https://localhost:5001
```

## Ekranlar

- `/`: Urun listeleme ve arama
- `/products/:id`: Urun detay
- `/cart`: Sepet ve siparis tamamlama
- `/login`: Giris
- `/register`: Kayit
- `/admin`: Admin istatistik paneli

## Admin Girisi

Admin paneli icin mail adresi:

```text
admin@siteprototipi.com
```

Bu mail ile bir kullanici kaydi olusturup giris yapildiginda admin menusu gorunur. Backend tarafinda admin istatistik endpointleri de ayni mail adresini kontrol eder.
