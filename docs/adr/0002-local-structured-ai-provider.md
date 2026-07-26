# ADR 0002 — Deterministik yerel yapılandırılmış sağlayıcı

- Durum: Kabul edildi
- Tarih: 2026-07-26

## Karar

İlk dikey dilim anahtarsız çalışan deterministik bir `LearningProvider`
adaptörüyle teslim edilir. Adaptör yalnızca kaynak parçalarından ders, soru,
rubrik ve değerlendirme üretir; her dönüş Zod ile doğrulanır.

## Gerekçe

Yerel kurulum ve otomatik testler ağ/model erişimine bağlı olmamalıdır.
Sağlayıcı sınırı gerçek LLM adaptörünün daha sonra aynı sözleşmeyle eklenmesini
sağlar. Yerel değerlendirme rubrik kavramları, gerekli koşullar, alternatifler
ve kritik hatalar üzerinden yapılır; tek referans cevaba benzerlik ölçmez.

## Sonuçlar

Dilsel kapsama gerçek bir modelden daha dardır. Düşük güven veya yetersiz kanıt
`uncertain` üretir ve hâkimiyet güncellemez.
