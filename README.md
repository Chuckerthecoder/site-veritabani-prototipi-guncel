# Site Veritabanı Prototipi: Full-Stack Bir Deneyim

Bu proje, veritabanı tasarımından arayüze kadar bir e-ticaret sisteminin nasıl bir "bütün" olarak çalıştığını anlamak için geliştirdiğim kişisel bir prototip çalışmasıdır.

## Proje Geçmişi ve Geliştirme Notları
Bu proje, aslında 8 ay önce aldığım SQL kursunun final ödevi olarak başlattığım bir çalışmanın güncel ve geliştirilmiş halidir. O dönemki temel SQL bilgilerimi; .NET 8, modern bir frontend mimarisi (React + Tailwind) ve Docker ile harmanlayarak bir prototipten "full-stack" bir uygulamaya dönüştürdüm.

Bu süreçte, karşılaştığım teknik engelleri aşmak ve kod kalitesini (özellikle Dapper kullanımı ve API güvenliği konularında) optimize etmek için zaman zaman yapay zeka destekli araçlardan faydalandım. Bu sayede, sadece kodu yazmakla kalmadım; yazılan kodun neden daha verimli olduğunu ve modern standartlara nasıl uyarlanacağını öğrenerek gelişim sürecimi hızlandırdım.

## Neden Bu Projeyi Yaptım?
Yazılım dünyasında genellikle backend ve frontend'in ayrı ayrı nasıl çalıştığına odaklanıyoruz. Ancak benim asıl merak ettiğim, veritabanındaki bir verinin arka tarafta nasıl işlenip, API üzerinden güvenle alınıp, kullanıcı ekranında nasıl anlamlı bir arayüze dönüştüğüydü. Bu proje, teorik bilgilerimi pratikteki gerçek dünya problemlerine (stok yönetimi, kullanıcı güvenliği, veri tutarlılığı) nasıl uygulayacağımı test ettiğim bir "oyun alanı" oldu.

## Neyi, Nasıl Çözdüm?
* **Stok Yönetimi:** Sipariş verilirken stokların güncellenmesi işini C# kodlarında karmaşıklaştırmak yerine, SQL Server tarafında bir **Trigger** ile otomatik hale getirdim.
* **Backend:** Dapper ile SQL sorgularını doğrudan kontrol ederek, veri erişim katmanının performansını ve öğrenilebilirliğini artırdım.
* **Güvenlik:** Kullanıcı şifrelerini BCrypt ile hash'leyerek sakladım ve JWT ile güvenli bir yetkilendirme altyapısı kurdum.
* **Frontend:** Vite ve React ile modern, bileşen tabanlı bir yapı kurdum. Tailwind CSS sayesinde arayüz tasarımını temiz ve hızlı tuttum.

## Proje Yapısı
```text
.
├── backend/      # .NET 8 Web API & Dapper
├── frontend/     # React, Vite, Tailwind
├── database/     # SQL Server scriptlerim
└── docs/         # Deployment notları
docs/DEPLOYMENT.md
```

Yayinlama adimlari `docs/DEPLOYMENT.md` dosyasinda anlatilmistir.
