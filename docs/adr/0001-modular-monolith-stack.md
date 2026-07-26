# ADR 0001 — TypeScript modüler monolit

- Durum: Kabul edildi
- Tarih: 2026-07-26

## Karar

Next.js 16 App Router, React 19, TypeScript 5.9, SQLite, Drizzle ORM, Zod,
unpdf, Recharts, Vitest ve Playwright kullanılacak. Tek dağıtılabilir uygulama
içinde domain sınırları `books`, `analysis`, `learning`, `assessment`,
`mastery` ve `progress` modülleriyle korunacak.

## Gerekçe

Boş depo için tek dil ve tek süreç yerel kurulumu basit tutar. SQLite ilk
tek-kullanıcılı sürüme uygundur; Drizzle şeması daha sonra PostgreSQL'e geçişi
kolaylaştırır. Zod kritik yapay zekâ çıktılarını çalışma zamanında doğrular.
Sağlayıcı arayüzü gerçek model entegrasyonunu domain kodundan ayırır.

## Sonuçlar

Uzun analiz işleri şimdilik istek sürecinde çalışır; büyük kitaplar için kalıcı
iş kuyruğu sonraki sağlamlaştırma adımıdır. SQLite eşzamanlı çok kullanıcılı SaaS
için nihai veritabanı değildir.
