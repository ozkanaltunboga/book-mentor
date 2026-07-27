# ADR 0008 — Destekli öğrenme kanıtını sunucuda türetme

- Durum: Kabul edildi
- Tarih: 2026-07-27

## Bağlam

BookMentor, ipucuyla düzeltilen cevabı öğrenme kanıtı olarak korumalı fakat
bağımsız doğru saymamalıdır. Assistance seviyesinin renderer veya HTTP gövdesi
üzerinden kabul edilmesi, istemcinin `0` göndererek mastery değerini yapay
biçimde yükseltebilmesine neden olur.

## Karar

Her attempt `assistance_level` (`0|1`) taşır. Değer istemciden alınmaz;
assessment servisi aynı sorunun en son doğrulanmış değerlendirmesindeki
`nextAction` değerinden türetir:

- önceki eylem `hint|reteach` ise sonraki attempt desteklidir (`1`),
- aksi halde bağımsızdır (`0`).

Destekli tam/alternatif doğru, normal bilgi katkısının yarısını ve hatırlama
katkısının üçte birini (yuvarlanmış) üretir; `independentCorrectCount` değerini
artırmaz. Daha sonra aynı soruya verilen bağımsız doğru, destekli kanıtın yerini
alabilir. Bütün attempt kayıtları denetim izi olarak korunur.

## Sonuçlar

- Mastery kanıt kaynağı istemci manipülasyonuna karşı sunucu sınırında korunur.
- Eski attempt kayıtları migration ile bağımsız (`0`) kabul edilir; geçmişte
  assistance bilgisi tutulmadığı için daha kesin bir backfill mümkün değildir.
- İlk sürüm yalnızca assistance seviyesi `1` ve yeniden öğretim aşaması `1`
  uygular. Aşama 2–4 eklenirken alan ve sözleşme yeni migration/sürümle
  genişletilmelidir; geçmiş migration değiştirilmez.