# Veri modeli

İlk dikey dilim aşağıdaki sürümlü çekirdeği kalıcılaştırır:

- `books`, `book_files`, `book_pages`
- `chapters`, `topics`, `concepts`, `source_references`
- `lessons`, `questions`, `attempts`
- `topic_mastery`, `review_schedules`

Tüm türetilmiş varlıklar `analysisVersion` üzerinden kitap analizine bağlanır.
`attempts.evaluationJson` doğrulanmış değerlendirme sözleşmesinin denetim
izidir. Gelecek varlıkların tam listesi normatif ürün şartnamesinin 19.
bölümündedir.

`books` ayrıca kalıcı analiz işi durumunu taşır: `status`,
`analysisStage`, `analysisProgress`, `processingStartedAt`, `completedAt` ve
`errorCode`. Bu alanlar uygulama yeniden başladığında yarım işlerin bulunmasını
ve kullanıcıya açıklanabilir ilerleme gösterilmesini sağlar.
