# ADR 0005 — PDF sayfa sınırını 1500'e yükseltme

- Durum: Kabul edildi
- Tarih: 2026-07-26

## Karar

Metin katmanlı PDF'ler için varsayılan sayfa sınırı 800'den 1500'e çıkarıldı.
Sınır `MAX_PDF_PAGES` ile 1–5000 arasında yapılandırılabilir; geçersiz değerler
güvenli varsayılan olan 1500'e döner.

## Gerekçe ve sonuçlar

Teknik referans kitapları ve kılavuzlar sıklıkla 800 sayfayı aşar. 1500 sayfa
ilk kullanıcı ihtiyacını karşılarken sınırsız sayfa fan-out riskini korur.
Analiz hâlen istek sürecinde çalıştığı için yüksek sayfa sayılarında süre ve
bellek tüketimi artabilir; kalıcı arka plan iş kuyruğu sonraki sağlamlaştırma
adımıdır.
