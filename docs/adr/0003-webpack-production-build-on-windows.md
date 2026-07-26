# ADR 0003 — Windows üretim derlemesinde webpack

- Durum: Kabul edildi
- Tarih: 2026-07-26

## Karar

Yerel Windows geliştirme ortamında `next build --webpack` kullanılacak.
Geliştirme sunucusu varsayılan Turbopack ile çalışmaya devam edebilir.

## Gerekçe

Next.js 16 derlemesi, sayfa verisi toplama aşamasında eager açılan native
`better-sqlite3` modülüyle Windows worker erişim ihlali (`3221225477`) üretti.
Veritabanı bağlantısı ilk gerçek sorguya kadar tembel başlatıldı ve worker
eşzamanlılığı bire indirildi. Ayrıca Node 22'yi açıkça destekleyen
`better-sqlite3@12.11.1` sabitlendi. Aynı kod Next'in desteklenen webpack üretim
hattında kararlı derlenir.

## Sonuçlar

Üretim derlemesi biraz daha yavaştır. Turbopack/native modül uyumluluğu ileride
yeniden doğrulanıp bu geçici uyumluluk kararı kaldırılabilir.
