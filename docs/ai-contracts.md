# Yapay zekâ görev sözleşmeleri

Kritik sağlayıcı çıktıları TypeScript tipine güvenilerek kullanılmaz; çalışma
zamanında Zod ile doğrulandıktan sonra servis ve veri katmanına geçebilir.

## Bugün uygulanan sözleşmeler

| Sözleşme | Girdi | Doğrulanan çıktı |
|---|---|---|
| `lesson.v1` | konu + kavramlar + getirilen kaynaklar | hedef, anlatım, örnek, kaynak kimlikleri, güven |
| `question.v1` | konu + kavramlar + getirilen kaynaklar | soru, `answer-rubric.v1`, kaynak kimlikleri, güven |
| `answer-rubric.v1` | soru üretim bağlamı | beklenen kavramlar, koşullar, alternatifler, kritik hatalar, kaynaklar |
| `answer-evaluation.v1` | soru + rubrik + cevap | sınıf, puan, teşhis, eylem, güven ve kaynak kapsamı |
| `reteaching.v1` | doğrulanmış değerlendirme + rubrik + kaynaklar | aşama 1, doğru noktalar, küçük ipucu, yeniden deneme istemi, güven ve kaynaklar |

Değerlendirme sınıfları: `fully_correct`, `alternative_correct`,
`partially_correct`, `critical_error`, `incorrect`, `uncertain`.

## Runtime doğrulama ve kaynak sınırı

- `lesson.v1` ve `question.v1` sürümü literal olarak doğrulanır.
- Zorunlu metinler boş olamaz; güven puanı `0–1` aralığındadır.
- Kaynak kimliği listeleri boş veya tekrarlı olamaz.
- Soru ile içindeki rubrik aynı kaynak kimliği kümesini kullanır.
- Sağlayıcı yalnızca servis tarafından gerçekten getirilen kaynak kimliklerine
  referans verebilir.
- Geçersiz çıktı transaction başlamadan `INVALID_PROVIDER_OUTPUT` (`502`)
  üretir; lesson/question kaydı yazılmaz.
- Ham sağlayıcı çıktısı hata yanıtına veya uygulama günlüğüne eklenmez.

Mevcut yerel sağlayıcı yalnızca `book` kaynak kapsamını kullanır. Geçerli
`answer-evaluation.v1` olmadan attempt, mastery veya review güncellenmez.
Eksik/yanlış değerlendirmedeki `hint|reteach` eylemi için `reteaching.v1`
transaction öncesinde doğrulanır; kaynak kapsamı dışındaki ipucu reddedilir.

Destekli deneme seviyesi sağlayıcı veya istemci beyanı değildir. Assessment
servisi aynı sorunun önceki doğrulanmış `nextAction` değerinden `0|1` olarak
türetir ve attempt ile birlikte saklar. Böylece ipucuyla doğru cevap bağımsız
mastery kanıtı gibi işlenemez.

## M3 kapsamında henüz uygulanmayan görevler

- `structure.extract.v1`
- kavram, ilişki, ön koşul ve öğrenme hedefi çıkarımı
- kaynak bloklama/chunk ve alaka sıralaması
- gerçek model adaptöründe timeout, en fazla iki retry, token/maliyet kaydı
- görev başına model seçimi ve düşük güven inceleme davranışı

Bu planlanan görevler uygulanana kadar dokümanda mevcut davranış gibi kabul
edilmemelidir. Sağlayıcı kapalıyken deterministik yerel fallback ve otomatik
testler korunacaktır.
