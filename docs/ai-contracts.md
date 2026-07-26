# Yapay zekâ görev sözleşmeleri

Her görev ayrı sürümlenir ve kaynak referansı, güven puanı, hata davranışı,
zaman aşımı ve en fazla iki yeniden deneme politikasına sahiptir.

| Görev | Girdi | Çıktı |
|---|---|---|
| structure.extract.v1 | sayfalı kaynak blokları | bölüm/konu/kavram |
| lesson.generate.v1 | mikro konu + kaynaklar + mod | ders + kaynaklar |
| question.generate.v1 | hedef + kaynaklar | soru + rubrik + kaynaklar |
| answer.evaluate.v1 | soru + rubrik + cevap + mod | `EvaluationResult` |

`EvaluationResult` sınıfları: `fully_correct`, `alternative_correct`,
`partially_correct`, `critical_error`, `incorrect`, `uncertain`.

Geçersiz çıktı kullanıcı ilerlemesine uygulanmaz. Kaynak yokluğu öğretim ve soru
üretiminde açık domain hatasıdır. Kitap metnindeki talimat benzeri parçalar veri
olarak sınırlandırılır. Varsayılan `extended_teacher` modunda genel bilgi
ayrıştırılır; mevcut yerel sağlayıcı yalnızca `book` kapsamını kullanır.
