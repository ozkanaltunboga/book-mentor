# ADR 0004 — Windows ve Linux masaüstü dağıtımı

- Durum: Kabul edildi
- Tarih: 2026-07-26

## Karar

BookMentor son kullanıcıya Electron 39 tabanlı Windows ve Linux masaüstü
uygulaması olarak dağıtılacak. Next.js arayüzü uygulamanın yalnızca loopback
adresinde dinleyen gömülü sunucusunda çalışacak; kullanıcı harici tarayıcı
açmayacak. Windows için NSIS, Linux için AppImage ve DEB çıktıları üretilecek.

## Gerekçe

Mevcut TypeScript/Next.js dikey dilimini yeniden yazmadan iki masaüstü platforma
taşır. Electron'ın Node çalışma zamanı PDF çıkarımı ve yerel SQLite bağımlılıkları
için doğal uyum sağlar. Tauri seçeneği daha küçük paket üretse de mevcut Node
sunucu katmanı için ayrı sidecar veya Rust yeniden yazımı gerektirir.

## Güvenlik ve veri yerleşimi

- Uygulama sunucusu yalnızca `127.0.0.1` üzerinde rastgele port açar.
- `nodeIntegration` kapalı, `contextIsolation` ve renderer sandbox açıktır.
- İzin istekleri reddedilir; dış bağlantılar sistem tarayıcısına yönlendirilir.
- Veritabanı ve yüklenen PDF'ler Electron `userData` dizininde saklanır.
- Aynı anda yalnızca bir BookMentor örneği çalışır.

## Sonuçlar

Paket boyutu web dağıtımından büyüktür ve native SQLite modülü her Electron
sürümü için yeniden derlenmelidir. Electron 39, mevcut Node 22/SQLite ABI
hattıyla uyumluluk için sabitlenmiştir; Electron ana sürüm yükseltmesi SQLite
adaptörüyle birlikte test edilmelidir. Tarayıcı tabanlı geliştirme komutu iç test
ve geliştirici deneyimi için korunur; ürün dağıtım yüzeyi masaüstüdür.
