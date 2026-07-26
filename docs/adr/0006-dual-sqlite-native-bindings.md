# ADR 0006 — Node ve Electron için ayrı SQLite native ikilileri

- Durum: Kabul edildi
- Tarih: 2026-07-26

## Bağlam

Sistem Node 22 geliştirme süreçlerinde ABI 127, Electron 39 içinde ABI 140
kullanır. Tek `better_sqlite3.node` dosyasını paketleme sırasında iki ABI
arasında yeniden derlemek, `desktop:dev` veya terminal testlerinden birini
kaçınılmaz olarak bozuyordu.

## Karar

Normal `node_modules` ikilisi Node ABI'sinde korunur. Electron için platform ve
mimariye özel ikili `desktop/native/<platform>-<arch>/` altında hazırlanır ve
masaüstü ana süreci `BOOKMENTOR_SQLITE_NATIVE_BINDING` ile bu dosyayı seçer.
Sürüm manifesti eşleşiyorsa derleme tekrar edilmez.

## Sonuçlar

Web testleri, CLI migration'ları ve Electron aynı kurulumda birbirini bozmadan
çalışır. Linux paketi Linux üzerinde kendi `linux-x64` ikilisini üretmelidir.
Electron veya `better-sqlite3` sürümü değiştiğinde hazırlama betiği ikiliyi
otomatik yeniden oluşturur.
