# Veri modeli

İlk dikey dilim aşağıdaki sürümlü çekirdeği kalıcılaştırır:

- `books`, `book_files`, `book_pages`
- `chapters`, `topics`, `concepts`, `source_references`
- `lessons`, `questions`, `attempts`
- `topic_mastery`, `review_schedules`

Tüm türetilmiş varlıklar `analysisVersion` üzerinden kitap analizine bağlanır.
`attempts.evaluationJson` doğrulanmış değerlendirme sözleşmesinin denetim
izidir. `attempts.assistanceLevel`, denemenin bağımsız (`0`) veya önceki
ipucundan sonra destekli (`1`) olduğunu taşır. Değer istemciden güvenilerek
alınmaz; önceki doğrulanmış değerlendirmeden sunucuda türetilir. Eski kayıtlar
migration ile `0` değerini alır. Gelecek varlıkların tam listesi normatif
ürün şartnamesinin 19.
bölümündedir.

`books` ayrıca kalıcı analiz işi durumunu taşır: `status`,
`analysisStage`, `analysisProgress`, `processingStartedAt`, `completedAt` ve
`errorCode`. Bu alanlar uygulama yeniden başladığında yarım işlerin bulunmasını
ve kullanıcıya açıklanabilir ilerleme gösterilmesini sağlar.
