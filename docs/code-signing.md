# Windows kod imzalama

BookMentor paket hattı Electron Builder'ın standart kod imzalama değişkenlerini
kullanır. Sertifika ve parola repoya veya `.env` dosyasına eklenmez.

Güvenilir bir Windows code-signing sertifikası (`.pfx`/`.p12`) sağlandıktan
sonra PowerShell oturumunda:

```powershell
$env:CSC_LINK = "C:\guvenli\konum\bookmentor-signing.pfx"
$env:CSC_KEY_PASSWORD = "<sertifika-parolası>"
npm run desktop:dist:signed
```

Kurucu ve ana çalıştırılabilir dosya imzalanır. Sertifika olmadan üretilen
geliştirme paketleri çalışır fakat Windows SmartScreen bilinmeyen yayıncı
uyarısı gösterebilir. SmartScreen itibarı, geçerli CA sertifikası ve zaman içinde
oluşan yayıncı itibarı gerektirir; self-signed sertifika bunu sağlamaz.
