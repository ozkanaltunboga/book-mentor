# ADR 0007 — Kalıcı, yeniden başlatılabilir analiz kuyruğu

- Durum: Kabul edildi
- Tarih: 2026-07-26

## Karar

Tek kullanıcılı masaüstü sürümünde ayrı bir harici kuyruk ürünü kullanılmadan
SQLite durum kayıtları ve uygulama içi tek tüketicili işleyici kullanılacak.
Kitap yükleme `pending` döner; aşama ve yüzde kalıcı olarak yazılır. Uygulama
açılışında `pending` ve yarım kalmış `processing` işleri yeniden kuyruğa alınır.

Analiz aşamaları:

`queued → validating → extracting → structuring → indexing → finalizing → completed|failed`

## Güvenlik ve idempotency

Yeniden işleme, aynı analiz sürümüne ait yarım türetilmiş sayfa/bölüm verilerini
transaction içinde temizleyip yeniden kurar. Silme isteği çalışan işi iptal
işaretiyle durdurur; depolama yolu beklenen kullanıcı-verisi dizini dışında ise
silme reddedilir.

## Sonuçlar

Bu yaklaşım yerel tek kullanıcı için ek servis kurulumu gerektirmez. Çok
kullanıcılı SaaS veya paralel analiz için yeterli değildir; o aşamada lease,
heartbeat ve ayrı worker süreçleri bulunan gerçek iş kuyruğuna taşınmalıdır.
