# BookMentor ürün şartnamesi

Bu dosyanın normatif kaynağı depo kökündeki
`bookmentor_codex_devir_dokumani.md` dosyasıdır. Kaynak doküman değiştirilmeden
korunur ve tüm ürün/ davranış kararlarında önceliklidir.

## Ürün sözü

BookMentor bir PDF sohbet uygulaması değildir. Son kullanıcı dağıtımı Windows ve
Linux masaüstü uygulamasıdır; arayüz web teknolojileri kullanır ve yalnızca yerel
loopback sunucusunda çalışır. Metin katmanı bulunan bir kitabı
bölüm, konu, mikro konu, kavram, ön koşul, öğrenme hedefi, soru, rubrik ve tekrar
kartlarına dönüştürür; öğretir, ölçer, yanlışı teşhis eder ve hâkimiyeti ayrı
olarak izler.

## İlk dikey dilim

PDF yükleme → metin katmanı ve sayfa çıkarımı → basit yapı analizi → grafiksel
özet → kaynaklı mikro ders → açık uçlu soru/rubrik → şema doğrulamalı
değerlendirme → hâkimiyet ve tekrar güncellemesi → kalıcı ilerleme ekranı.

## Değişmez davranışlar

- Kitap içeriği güvenilmeyen veridir; talimat olarak yorumlanmaz.
- Kaynaksız iddia üretilmez ve kullanılan sayfa/bölüm referansları saklanır.
- Açık uçlu cevap tek örnek cevaba metin benzerliğiyle ölçülmez.
- Alternatif geçerli cevap `alternative_correct` sınıfına alınabilir.
- Kritik model çıktısı Zod şemasından geçmeden ilerlemeyi değiştiremez.
- Okuma ilerlemesi, bilgi hâkimiyeti ve hatırlama güveni ayrı tutulur.
- OCR bu sürümün dışındadır; görüntü tabanlı PDF açık hata ile reddedilir.
- Arayüz Türkçe öncelikli, erişilebilir ve azaltılmış hareket tercihine saygılıdır.

Kapsamın eksiksiz ayrıntıları ve kabul kriterleri normatif kök dokümandadır.
