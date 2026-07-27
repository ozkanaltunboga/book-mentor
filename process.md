# BookMentor geliştirme ilerlemesi

Son güncelleme: 2026-07-27

Uygulama sürümü: `0.1.0`
Ana şartname: `bookmentor_codex_devir_dokumani.md`

## Bu dosyanın amacı

Bu dosya “şu anda ne kadar ilerledik?” sorusunun kısa fakat kanıtlanabilir
cevabıdır. Ürün gereksinimlerinin kaynağı değildir; kaynak şartname ile gerçek
kod arasındaki ilerleme kaydıdır.

## Yönetici özeti

- İlk uçtan uca dikey dilim: **tamamlandı**
- Windows masaüstü çalıştırma ve kurucu: **tamamlandı**
- Günlük kullanılabilir kitaplık ve analiz yaşam döngüsü: **tamamlandı**
- Tam ürün şartnamesine göre ağırlıklı MVP ilerlemesi: **yaklaşık %35**
- Bir sonraki ana hedef: **gerçek yapılandırılmış AI sağlayıcısı + RAG + güçlü
  kitap analizi**

`%35` bir takvim veya test coverage ölçüsü değildir. Ürün şartnamesindeki
özelliklerin kapsamı, derinliği, güvenlik riski ve bağımlılıkları dikkate alınarak
verilmiş mühendislik tahminidir.

## Alan bazında ilerleme

| Alan | Tahmini durum | Kanıt / açıklama |
|---|---:|---|
| Masaüstü temel ve yerel veri | %85 | Electron, SQLite, migration, Windows kurucu ve paket testi var |
| PDF yükleme ve dosya yönetimi | %80 | PDF doğrulama, 20 MB, 1500 sayfa, metin katmanı, silme var |
| Analiz yaşam döngüsü | %75 | Kuyruk, aşama/yüzde, retry, restart ve hata ekranı var |
| Kitap yapısı ve içerik analizi | %35 | Başlık gruplama ve kavram sıklığı var; gerçek semantik analiz yok |
| RAG ve model orkestrasyonu | %20 | Kaynak sınırı ve sözleşmeler var; gerçek model/chunk indeksi yok |
| Ders ve soru motoru | %35 | Mikro ders, soru ve rubrik var; lesson/question çıktıları runtime Zod ve kaynak sınırıyla doğrulanıyor |
| Adaptif öğretim | %20 | İlk eksik/yanlış cevapta kaynak-sınırlı küçük ipucu ve destekli tekrar var; aşama 2–4 ile dinamik zorluk henüz yok |
| Yerleştirme ve kişiselleştirme | %0 | Amaç, süre ve seviye testi henüz yok |
| Hâkimiyet ve tekrar | %35 | Basit mastery/recall/review ve soru bazlı kanıt tekilleştirmesi var; tam tekrar merkezi yok |
| Görselleştirme | %40 | Analiz grafikleri, radar ve ısı haritası temeli var |
| Güvenlik ve gizlilik | %45 | Yerel izolasyon ve girdi kontrolleri var; kapsamlı hardening yok |
| Dağıtım ve operasyon | %55 | Windows kurucu var; Linux CI, imza ve auto-update yok |

## Tamamlanan kullanıcı yolculuğu

1. Kullanıcı Windows masaüstü uygulamasını açar.
2. Metin katmanlı PDF seçer.
3. Yükleme isteği analizi beklemeden kitabı kuyruğa alır.
4. Kullanıcı analiz aşaması ve yüzdesini görür.
5. Uygulama kapanırsa `pending/processing` iş yeniden açılışta bulunur.
6. PDF sayfaları ve kaynak metin çıkarılır.
7. Bölüm, konu ve kavram temeli oluşturulur.
8. Grafiksel analiz ekranı gösterilir.
9. Kullanıcı kaynaklı mikro derse girer.
10. Açık uçlu soruyu kendi sözleriyle cevaplar.
11. Rubrik tabanlı, Zod doğrulamalı değerlendirme yapılır.
12. Alternatif geçerli cevap `alternative_correct` olabilir.
13. Eksik veya yanlış cevapta doğru kısım, küçük ipucu ve yeniden deneme alanı gösterilir.
14. İpucuyla düzeltilen yanıt öğrenme kanıtı olur fakat bağımsız doğru sayılmaz.
15. Hâkimiyet ve tekrar tarihi güncellenir.
16. İlerleme ekranı ve kitaplık kalıcı sonucu gösterir.

## Tamamlanan teknik kilometre taşları

### 1. Boş depodan modüler monolite geçiş

- Next.js/React/TypeScript uygulama iskeleti
- SQLite + Drizzle şema ve migration sistemi
- Domain, servis, route handler ve UI sınırları
- ADR kayıtları ve temel proje dokümantasyonu

### 2. PDF ve kaynak zinciri

- MIME/uzantı, `%PDF-` imzası, boyut ve sayfa sınırı
- Şifreli, bozuk ve metin katmansız PDF hata kodları
- Sayfa numarasıyla metin saklama
- Konu ve kaynak referansı bağlantısı
- Ham kitap metnini loglamama

### 3. Öğrenme dikey dilimi

- Deterministik yerel `LearningProvider`
- Sürümü tanımlı ders, soru, rubrik ve değerlendirme çıktıları
- Tek referans cevaba metin benzerliği kullanmama
- Alternatif doğru, kısmi, kritik hata, yanlış ve belirsiz sınıfları
- Hâkimiyet ve basit aralıklı tekrar

### 4. Masaüstü dağıtımı

- Electron sandbox ve context isolation
- Yalnızca `127.0.0.1` üzerinde rastgele port
- Windows NSIS kurucusu
- BookMentor uygulama ikonu
- Node ABI 127 / Electron ABI 140 için ayrı SQLite ikilileri
- Testler için izole Electron userData dizinleri

### 5. Kalıcı kitaplık ve analiz kuyruğu

- `queued → validating → extracting → structuring → indexing → finalizing`
- Kalıcı yüzde, hata, başlangıç ve tamamlanma zamanı
- Açılışta yarım işi yeniden başlatma
- Yeniden deneme ve tam silme
- Eski kitapları yeni duruma taşıyan backfill migration

## Değişiklik günlüğü

### 2026-07-27 — İlk aşama adaptif yeniden öğretim

- Çalışma, kullanıcının öğretim davranışını öne alma talimatıyla temiz
  `origin/main` üzerinden `feature/adaptive-reteaching-foundation` dalında
  başlatıldı. M3 iptal edilmedi; ilk M5 dikey dilimi önceliklendirildi.
- İlk eksik veya yanlış cevap artık yalnızca puan göstermiyor: doğru bulunan
  kısım, kaynak/rubrik sınırındaki küçük ipucu ve cevabı tamamlama alanı sunuyor.
- `reteaching.v1` runtime Zod sözleşmesi; yalnızca aşama `1`, kaynak kimlikleri,
  doğru noktalar, ipucu, yeniden deneme istemi ve güven puanını doğruluyor.
- Denemelere migration ile `assistance_level` eklendi. Bu değer istemciden
  güvenilmiyor; aynı sorunun önceki doğrulanmış sonucundan sunucuda türetiliyor.
- İpucuyla doğru cevap azaltılmış öğrenme kanıtı olarak `%10` bilgi / `%5`
  hatırlama katkısı sağlıyor fakat `independentCorrectCount` değerini artırmıyor.
  Sonraki bağımsız doğru aynı sorudaki destekli kanıtın yerini alabiliyor.
- Ders ekranına profesyonel `1/4` öğrenme merdiveni eklendi. Bu sürümde yalnızca
  “Küçük ipucu” aktiftir; farklı örnek, başka anlatım ve yakın tekrar sonraki
  dilimlerdir.
- TDD RED kanıtında yeniden öğretim sözleşmesi yoktu ve destekli doğru `%20`
  bağımsız kanıt sayılıyordu. GREEN sonucunda `42/42` birim testi geçti.
- Coverage: genel statements `%90,69`, branches `%88,62`, functions `%96,72`,
  lines `%92,51`; `contracts.ts`, `local-provider.ts`, `mastery.ts` branch
  değerleri sırasıyla `%93,75`, `%97,72`, `%96,77`.
- Tam doğrulama: lint, TypeScript strict, production build, `4/4` web E2E,
  paketlenmiş Windows Electron `1/1`, geliştirme/restart Electron `1/1` ve
  `npm audit` 0 açıkla geçti. İlk toplu masaüstü koşusunda geliştirme penceresi
  zaman aşımına uğradı; açık BookMentor/Electron süreci bulunmadı ve aynı test
  kod değişmeden temiz tekrar koşusunda geçti.
- Kalan risk: Aşama 2–4, farklı soru varyantı, ön koşul kontrolü ve kritik hata
  için ayrı öğretim yolu henüz yok. Yerel sağlayıcının dilsel kapsamı sınırlı.
- Sıradaki adım: Kullanıcının gerçek PDF ile ilk aşama görsel/davranış kabulü;
  ardından ikinci başarısız denemede daha güçlü ipucu ve farklı örnek.

### 2026-07-27 — PDF yapı ve responsive arayüz entegrasyonu

- `feature/pdf-structure-hardening` ve `feature/responsive-home-layout`,
  güncel `origin/main` tabanlı `feature/pdf-responsive-integration` dalında
  geçmişleri korunarak merge edildi.
- Kod ve testler otomatik birleşti. `process.md` çatışmasında iki feature’ın
  değişiklik günlükleri birlikte korunarak çözüldü.
- Grafik veri dönüşümü React render bileşeninden ayrı saf modüle taşındı;
  böylece birim testi render satırlarını yapay biçimde coverage kapsamına
  almadan gerçek dönüşümü ölçüyor.
- Değişen modül coverage değerleri: PDF analizi statements `%98,38`, branches
  `%89,79`, functions `%100`, lines `%100`; grafik veri dönüşümü `%100`.
- Birleşik doğrulama: lint ve TypeScript strict geçti, `34/34` birim testi,
  production build, `3/3` web E2E, paketlenmiş Electron smoke `1/1`,
  geliştirme/restart Electron E2E `1/1` ve `npm audit` 0 açıkla geçti.
- İlk geliştirme Electron denemesi, kullanıcının açık responsive BookMentor
  örneğinin `requestSingleInstanceLock()` kilidi nedeniyle pencere açmadan
  zaman aşımına uğradı. Açık örnek kapandıktan sonra aynı test değişiklik
  yapılmadan temiz koşulda geçti; ürün regresyonu bulunmadı.
- Kullanıcının geniş ekran analiz panosu, kısa grafik etiketleri ve öğrenme yolu
  ekran görüntüleri görsel kabul kanıtı olarak alındı.
- Kalan risk: Eski tamamlanmış kitaplar otomatik yeniden analiz edilmez; yeni
  PDF yapı davranışı için mevcut yanlış kitap kaydı silinip yeniden yüklenmeli.
- Teslim: `feature/pdf-responsive-integration`, yerel tam kalite kapıları ve
  kullanıcı onayından sonra GitHub PR `#1` ile `main`e merge edildi. Merge
  commit'i `cfec6f2` ve `origin/main` ile yerel `main` eşitlendi.
- Sıradaki adım: birleşik masaüstü sürümünde gerçek LPIC PDF kabulünü
  tekrarlamak; ardından M3 analiz hiyerarşisi çalışmalarına dönmek.

### 2026-07-27 — Gerçek PDF bölüm yapısı sağlamlaştırması

- Geliştirme `main` yerine `feature/pdf-structure-hardening` dalında TDD ile
  başlatıldı. Bundan sonraki özellikler için `feature/*`, hata düzeltmeleri için
  `fix/*` ve pull request üzerinden ana dala birleştirme kuralı kalıcılaştırıldı.
- İçindekiler başlıklı veya yoğun bölüm/sayfa numarası deseni taşıyan sayfalar
  fiziksel bölüm başlangıcı olmaktan çıkarıldı.
- Bölüm başlıklarının sonundaki baskı sayfa numaraları temizleniyor ve ardışık
  sayfalarda tekrarlanan aynı bölüm üstbilgisi tek bölüm aralığında birleşiyor.
- Başlık tespiti sayfanın ilk altı anlamlı satırıyla sınırlandı; önsöz/içindekiler
  sayfaları açık bölüm bulunan kitaplarda yapay ilk bölüm üretmiyor.
- Tek bölüm için sezgisel süre tahmini 480 dakika ile sınırlandı; ekran
  görüntülerinde görülen 835+ dakikalık aykırı değer regresyon testine alındı.
- Kalıcı `test:coverage` komutu ve Vitest V8 coverage sağlayıcısı eklendi;
  üretilen `coverage/` çıktısı ESLint kapsamından çıkarıldı.
- İlk gerçek LPIC kabul testinde bölüm sayısı `39`dan `13`e, toplam süre
  `6705`ten `1435` dakikaya düştü ve sayfa numaralı tekrarlar temizlendi.
  Ancak Introduction sayfasındaki “Chapter 5 ... This chapter...” açıklaması
  `s.27` kaynaklı sahte ilk ders ürettiği için kabul testi reddedildi.
- Anlatı cümlesine dönüşen `This chapter/part` ve `Bu bölüm/kısım` referansları
  yapısal bölüm başlığı olmaktan çıkarıldı; gerçek bölüm açılışı korunuyor.
- İkinci gerçek LPIC kabulünde yapı `12` temiz bölüme ve `1205` dakikaya
  geriledi; ancak `s.56` kaynak sayfasının yalnızca sayfa numarasız Chapter 1–6
  kataloğu olduğu salt okunur veri incelemesiyle doğrulandı. Kaynağın bu
  katalogdan başlaması nedeniyle ders kabulü reddedildi.
- Aynı sayfada üç veya daha fazla ayrı bölüm başlığı bulunan sayfa numarasız
  Part/Exam genel bakış sayfaları artık katalog kabul edilip kaynak kapsamından
  çıkarılıyor.
- TDD kanıtı: ilk RED aşamasında 3, manuel kabul sonrası ikinci RED aşamasında
  1 ve katalog bulgusu için üçüncü RED aşamasında 1 test hedef kusurlar
  nedeniyle başarısızdı. GREEN sonucunda analiz testleri `8/8` geçti.
  `analysis.ts` coverage: statements `%98,38`, branches `%89,79`, functions
  `%100`, lines `%100`.
- Tam doğrulama: lint uyarısız, TypeScript strict, `33/33` birim testi,
  production build, web E2E `2/2`, Electron E2E `2/2` ve `npm audit` 0 açık.
- İlerleme etkisi: M2 sezgisel yapı çıkarımı daha güvenilir hale geldi; gerçek
  bölüm-alt başlık-konu hiyerarşisi ve semantik çıkarım hâlen M3 kapsamındadır.
- Kalan risk: Daha önce tamamlanmış kitaplar otomatik yeniden analiz edilmez.
  Mevcut yanlış sonuçları görmek için kitap silinip yeniden yüklenmelidir;
  ilerlemeyi koruyan sürümlü yeniden analiz ayrı bir özellik olarak tasarlanacak.
- Sıradaki adım: Aynı gerçek LPIC PDF ile üçüncü manuel kabul testi; ardından
  bölüm, konu ve mikro konu hiyerarşisi ile düşük güven inceleme akışı.

### 2026-07-27 — Geniş ekran öğrenme sayfaları ve okunabilir süre grafiği

- 1440 piksel ve üzerindeki ekranlarda analiz, ders, ilerleme ve analiz durumu
  sayfa kabukları ana ekranla aynı kontrollü genişliğe getirildi.
- Ders ekranının metin sütunu aşırı uzatılmadan 320 piksellik kaynak paneli ve
  en fazla 1100 piksellik içerik alanıyla merkezlendi.
- Süre grafiğinde üst üste binen uzun başlıklar yerine `01`, `02` biçimindeki
  kaynak-sırası kodları kullanıldı; Recharts görünür alana göre etiket
  seyreltiyor, tam bölüm adı ve süre çubuk araç ipucunda korunuyor.
- Grafiğin altına numaraların anlamını açıklayan kısa kullanım notu eklendi.
  Öğrenme yolu listesi tam başlıkları görünür tutmaya devam ediyor.
- TDD RED kanıtında analiz ve ilerleme 1180, ders 1240 pikselde kalıyor ve kısa
  grafik etiketi üretilmiyordu. GREEN testleri üç sayfanın en az 1680 piksele
  genişlediğini ve eksen etiketlerinin iki basamaklı olduğunu doğruladı.
- Doğrulama: lint ve TypeScript strict kontrolü geçti, `29/29` birim testi,
  production build, `3/3` web E2E, `2/2` Electron E2E ve `npm audit` 0 açıkla
  geçti.
- Coverage eklentisi projede kurulu olmadığından ayrıca coverage raporu
  üretilemedi; yeni saf grafik dönüşümü sınırları birim testinde, görünür
  bileşen davranışı tam E2E yolculuğunda kapsandı.
- Kalan iş: kullanıcının analiz, ders ve ilerleme ekranlarını gerçek kitabıyla
  tam ekran görsel kabul testinden geçirmesi.
- Sıradaki adım: responsive ve PDF yapı feature dallarını kabul sonrası
  `main` üzerinde birleştirmek.

### 2026-07-27 — Ana ekran geniş ekran yerleşimi

- Ana ekranın 1360 pikseldeki 1180 piksellik mevcut yerleşimi korundu.
- 1440 piksel ve üzerindeki ekranlarda ana içerik ile üst başlık kontrollü
  biçimde genişletildi; 1920 piksel görünümde içerik 1760 piksele ulaşıyor ve
  iki yandaki boşluk 80 piksele düşüyor.
- Kahraman alanı ve PDF yükleme paneli oranları geniş ekran için dengelendi;
  metin satır uzunluğu 720, yükleme paneli 620 pikselle sınırlandı.
- Davranış ayrı `feature/responsive-home-layout` dalında ve temiz `main`
  tabanlı çalışma ağacında geliştirildi.
- TDD RED kanıtında 1920 piksel görünümde ana ekran genişliği 1180 pikselde
  kalıyordu; yeni Playwright testi bu değerin en az 1680 olmasını bekliyordu.
- Doğrulama: lint ve TypeScript strict kontrolü geçti, `28/28` birim testi,
  production build, `3/3` web E2E, `2/2` Electron E2E ve `npm audit` 0 açıkla
  geçti.
- İlerleme yüzdesi değişmedi; çalışma mevcut M7 arayüz temelinin geniş ekran
  kullanılabilirliğini iyileştirdi.
- Kalan iş: analiz, ders ve ilerleme ekranlarının geniş ekran kullanımı ayrı
  görsel kabul ve feature çalışmalarıyla ele alınmalı.
- Sıradaki adım: kullanıcının masaüstü tam ekran görüntüsüyle görsel kabulü.

### 2026-07-27 — Ders ve soru çıktılarında runtime sözleşme kapısı

- `lesson.v1` ve `question.v1` sağlayıcı çıktıları için çalışma zamanı Zod
  şemaları eklendi; sürüm, zorunlu metinler, kaynaklar ve `0–1` güven puanı
  doğrulanıyor.
- Kaynak kimliklerinin boş veya tekrarlı olması reddediliyor. Soru çıktısı ile
  içindeki rubrik aynı kaynak kümesini kullanmak zorunda.
- Sağlayıcının yalnızca gerçekten getirilen kaynak kimliklerini kullanmasına
  izin veriliyor; uydurulmuş veya kapsam dışı kaynak `INVALID_PROVIDER_OUTPUT`
  (`502`) domain hatası üretiyor.
- Ders ve soru çıktıları veritabanı transaction'ından önce ayrıştırılıyor;
  geçersiz çıktı lesson/question kayıtlarına işlenmiyor ve ham model çıktısı
  kullanıcıya veya loga taşınmıyor.
- TDD RED checkpoint'i eksik şema/ayrıştırıcıları doğruladı. GREEN sonucunda
  sözleşme testleri `8/8` ve geçerli yerel provider E2E akışı geçti.
- Değişen `contracts.ts` modülünde coverage: statements `%96,15`, branches
  `%91,66`, functions `%100`, lines `%100`.
- Tam doğrulama: lint uyarısız, TypeScript strict, `28/28` birim testi,
  production build, web E2E `2/2`, Electron E2E `2/2` ve `npm audit` 0 açık.
- Toplam MVP ilerleme yüzdesi değişmedi; gerçek model adaptörü ve analiz görev
  sözleşmeleri hâlen M3 kapsamındadır.
- Kalan risk: Aynı konu için eşzamanlı iki lesson isteği çift lesson/question
  kaydı üretebilir; şemada `lessons.topicId` benzersiz değildir.
- Sıradaki adım: Ders oluşturma yarışını unique constraint, migration ve
  eşzamanlı istek testiyle kapatmak.

### 2026-07-27 — Soru bazlı mastery kanıt bütünlüğü

- Aynı soruya verilen tekrar cevapların mastery ve `independentCorrectCount`
  değerlerini yapay biçimde yükseltmesi engellendi.
- Bir konuya ait denemeler soru kimliğine göre gruplanıyor; her soru yalnızca en
  güçlü doğrulanmış değerlendirmesiyle mastery'ye katkı veriyor. Sonraki daha
  iyi cevap önceki zayıf kanıtın yerini alabiliyor.
- Kritik hata sayısı aynı sorunun tekrarlarıyla şişmiyor; belirsiz cevap önceki
  yanlış kanıtı sessizce kaldıramıyor.
- Yeni öğrenme kanıtı üretmeyen tekrar gönderimleri mevcut review tarihini ileri
  taşımıyor. Tüm denemeler denetim izi olarak `attempts` tablosunda korunuyor.
- TDD RED kanıtı birim ve web E2E düzeyinde ayrı checkpoint commit'leriyle
  kaydedildi; eski davranış ikinci aynı cevapta mastery'yi `%20`den `%40`a
  çıkarıyordu.
- Doğrulama: lint uyarısız geçti, TypeScript strict kontrolü geçti, `21/21`
  birim testi geçti, production build geçti, web E2E `2/2`, Electron E2E `2/2`
  ve `npm audit` 0 açık ile geçti.
- Değişen mastery modülünde coverage: statements `%96,66`, branches `%95,83`,
  functions `%100`, lines `%100`.
- Toplam MVP ilerleme yüzdesi değişmedi; bu çalışma mevcut M6 temelinin veri
  bütünlüğünü sağlamlaştırdı.
- Kalan risk: Bir konuda hâlen tek soru üretiliyor. M5 kapsamında soru varyantı,
  ipucu kullanımı ve bağımsızlık kuralları açık veri modeliyle genişletilmeli.
- Sıradaki adım: ders ve soru sağlayıcı çıktıları için çalışma zamanı Zod
  şemaları eklemek.

### 2026-07-26 — Dokümantasyon tamamlanma kuralı

- Her geliştirme ve düzeltmeden sonra ilgili devir belgelerinin aynı iş
  kapsamında güncellenmesi zorunlu hale getirildi.
- Kural `AGENTS.md`, `process.md` ve `docs/handover.md` içinde kalıcılaştırıldı.
- İlerleme yüzdesi değişmedi; ürün davranışı veya çalışma kodu değiştirilmedi.
- Doğrulama: Markdown bağlantı ve metin bütünlüğü kontrolü.
- Kalan risk: Kuralın uygulanması süreç disiplinine bağlıdır; gelecekte CI
  üzerinden belge güncelliği denetimi eklenebilir.
- Sıradaki adım: M3 gerçek RAG çalışma paketine başlamak.

### 2026-07-26 — GitHub teslim kuralı

- Resmî uzak depo `https://github.com/ozkanaltunboga/book-mentor` olarak
  belirlendi.
- Her çalışma sonrasında belgeler ve doğrulamalarla birlikte commit/push
  yapılması `AGENTS.md` ve `docs/handover.md` içine zorunlu teslim adımı olarak
  eklendi.
- İlerleme yüzdesi değişmedi; ürün çalışma kodu değiştirilmedi.
- GitHub CLI `2.96.0` ile `ozkanaltunboga` hesabının SSH kimlik doğrulaması
  doğrulandı.
- Uzak deponun boş olduğu ve hesap yetkisinin `ADMIN` olduğu doğrulandı.
- Yerel depo `main` dalında başlatıldı ve SSH `origin` bağlantısı kuruldu.
- İlk kaynak anlık görüntüsü `5cf6b6d` commit'iyle uzak `main` dalına push
  edildi.
- Kaynak kontrolüne kullanıcı PDF'leri, SQLite verileri, bağımlılıklar, derleme
  ve kurucu çıktılarının girmemesi sağlandı.
- Temiz klonda `test:desktop` çalışabilsin diye fixture ve paket üretimi
  `pretest:desktop` önkoşuluna bağlandı.
- Windows/Linux katkılarında tutarlı satır sonları için `.gitattributes`
  eklendi.
- Doğrulama: lint, TypeScript, `11/11` birim testi, üretim derlemesi, `2/2` web
  E2E, `2/2` Electron E2E ve `npm audit` geçti.
- Sıradaki adım: M3 gerçek RAG çalışma paketine başlamak.

## Güncel kalite durumu

Son tam doğrulamada:

- Lint: geçti
- TypeScript strict kontrolü: geçti
- Birim testleri: `34/34`
- Web E2E: `3/3`
- Masaüstü E2E: `2/2`
- Paketlenmiş Windows uygulamasında gerçek PDF analizi: geçti
- Uygulama kapanıp açıldığında yarım analizi sürdürme: geçti
- Production build: geçti
- `npm audit`: 0 bilinen açık
- Windows kurucusu: `dist/BookMentor Setup 0.1.0.exe`

## Bilinen eksikler ve dürüst sınırlar

- “AI” davranışı şu anda gerçek LLM değil, deterministik yerel sağlayıcıdır.
- Bölüm ve kavram çıkarımı sezgiseldir; karmaşık içindekiler/tablo/kod
  yapılarında yeterli değildir.
- İçerik semantik chunk indeksine veya embedding aramasına sahip değildir.
- Analiz yeniden başlatılabilir fakat sayfa checkpoint'inden devam etmez;
  idempotent biçimde yeniden analiz eder.
- PDF çıkarımı aynı uygulama sürecindedir; ayrı CPU worker yoktur.
- Uyarlanabilir yerleştirme testi yoktur.
- Dört aşamalı ipucu/yeniden öğretim döngüsünün ilk küçük ipucu aşaması
  vardır; aşama 2–4 yoktur.
- Çoktan seçmeli ve uygulama soruları yoktur.
- Tekrar merkezi ve farklı gün mastery doğrulaması yoktur.
- Linux paketi tanımlı fakat Linux CI'da doğrulanmamıştır.
- Windows kurucusu güvenilir yayıncı sertifikası olmadığı için imzasızdır.
- Otomatik güncelleme ve yedekleme yoktur.
- Resmî GitHub deposu `https://github.com/ozkanaltunboga/book-mentor` olarak
  bağlanmıştır.

## Sıradaki çalışma paketi

Kullanıcının açık ürün önceliğiyle mevcut çalışma paketi
`M5 — Adaptif ders ve yeniden öğretim` olarak öne alınmıştır:

1. ✅ İlk eksik/yanlış cevapta küçük ipucu ve destekli kanıt ayrımı
2. İkinci başarısız denemede daha güçlü ipucu ve farklı örnek
3. Üçüncü başarısız denemede anlatım biçimini değiştirme
4. Dördüncü başarısız denemede gerekçeli cevap ve yeni benzer soru
5. Sürekli yanlışta ön koşul kontrolü ve kritik hata yolu

M3 gerçek RAG paketi iptal edilmemiştir; gerçek model, semantik kaynak getirme
ve analiz hiyerarşisi için hâlâ zorunlu ana mimari kilometre taşıdır.

## Güncelleme kuralı

Her geliştirme, düzeltme veya yapılandırma işinden sonra:

1. Bu dosyaya yapılan işin sonucu, ilerleme etkisi, doğrulama sonucu, kalan risk
   ve sıradaki adım işlenmeli.
2. `docs/roadmap.md` içindeki kilometre taşı ve durumlar gözden geçirilmeli.
3. Ürün davranışı, mimari, teknoloji, komut veya veri yerleşimi değiştiyse
   `docs/handover.md` güncellenmeli.
4. Yeni ya da geri döndürülmesi maliyetli teknik karar varsa `docs/adr/` altına
   karar kaydı eklenmeli.
5. Kurulum, çalıştırma veya temel kullanım değiştiyse `README.md`
   güncellenmeli.
6. Yüzdeler ve kanıtlar kodun gerçek durumuyla yeniden karşılaştırılmalı.
7. Test sayıları yalnızca gerçekten çalıştırılan son sonuçlarla yazılmalı;
   çalıştırılmayan veya başarısız testler açıkça belirtilmeli.
8. Bilinen riskler silinmemeli; çözüldüyse tamamlananlar bölümüne taşınmalı.

Dokümantasyon güncellemesi işin “tamamlandı” tanımının parçasıdır.
