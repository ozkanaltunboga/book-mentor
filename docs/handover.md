# BookMentor devir ve proje el kitabı

Son güncelleme: 2026-07-27

Hedef okuyucu: projeyi devralan geliştirici, teknik lider veya yapay zekâ ajanı

## Okuma sırası

Projeye ilk kez giren kişi veya ajan şu sırayla okumalıdır:

1. `bookmentor_codex_devir_dokumani.md` — normatif ürün şartnamesi
2. `docs/handover.md` — bu hızlı devir rehberi
3. `process.md` — gerçek ilerleme ve kalan işler
4. `docs/roadmap.md` — uygulanma sırası
5. `docs/architecture.md` ve `docs/data-model.md`
6. `docs/ai-contracts.md`
7. İlgili `docs/adr/` kararları

Çelişki halinde öncelik:

1. Kullanıcının güncel açık talimatı
2. Normatif kök şartname
3. Kabul edilmiş ADR
4. Mimari ve roadmap
5. Bu el kitabı

---

## Ürün hakkında temel sorular

### BookMentor nedir?

BookMentor, kullanıcının yüklediği bir PDF kitabı yalnızca özetlemek yerine
yapılandırılmış bir öğrenme yolculuğuna dönüştüren yerel Windows/Linux masaüstü
uygulamasıdır.

### Ne işe yarayacak?

Kitabı bölümlere, konulara, mikro konulara, kavramlara, ön koşullara ve öğrenme
hedeflerine dönüştürecek; kullanıcıya kaynaklı mikro dersler verecek; sorularla
gerçekten öğrenip öğrenmediğini ölçecek; eksikleri teşhis edecek; hâkimiyet ve
hatırlama güvenini güncelleyip tekrar planlayacaktır.

### Bir PDF sohbet uygulaması mı?

Hayır. Sohbet ana ürün değildir. Ana değer:

- yapılandırılmış öğretim,
- açık uçlu ölçme,
- yanlışın nedenini teşhis,
- alternatif doğru cevabı tanıma,
- hâkimiyet takibi,
- aralıklı tekrar,
- kaynak izlenebilirliğidir.

### Kimler için?

İlk sürüm tek kullanıcı içindir. Özellikle teknik ve kavramsal PDF kitaplarını
öğrenmek isteyen bireysel kullanıcı hedeflenir.

### Hangi dil?

Arayüz Türkçe önceliklidir. Kod ve veri sözleşmeleri ileride çok dil eklenmesini
engellemeyecek şekilde İngilizce teknik adlar kullanır.

### Program internet gerektiriyor mu?

Mevcut yerel sağlayıcıyla hayır. PDF, veritabanı ve öğrenme verileri yerelde
kalır. Gelecekte gerçek bulut modeli eklenirse yalnızca gerekli kaynak parçaları
sağlayıcıya gönderilecek ve bu davranış kullanıcıya açıkça anlatılacaktır.

### Desteklenen dosyalar neler?

Şu anda yalnızca metin katmanı bulunan PDF:

- en fazla 20 MB,
- varsayılan en fazla 1500 sayfa,
- OCR yok,
- EPUB/DOCX/TXT yok.

`MAX_UPLOAD_BYTES` ve `MAX_PDF_PAGES` geliştirme ortamında değiştirilebilir.

---

## Mevcut ürün deneyimi

### Kullanıcı bugün ne yapabilir?

- Masaüstü uygulamasını açabilir.
- PDF yükleyebilir.
- Canlı analiz aşaması/yüzdesini izleyebilir.
- Uygulamayı kapatıp yarım analizi yeniden başlatabilir.
- Kitaplığında eski kitapları görebilir.
- Başarısız analizi yeniden deneyebilir veya kitabı tamamen silebilir.
- Grafiksel analiz panosunu açabilir.
- İlk kaynaklı mikro derse girebilir.
- Açık uçlu cevap verebilir.
- İlk eksik veya yanlış cevapta doğru bulunan kısmı, küçük ipucunu ve yeniden
  deneme alanını görebilir.
- İpucuyla düzelttiği cevabın öğrenme kanıtı olduğunu fakat bağımsız doğru
  sayılmadığını görebilir.
- Rubrik sonucunu ve güncellenen mastery değerini görebilir.
- İlerleme radar/ısı haritasını açabilir.
- Ana ekran, analiz, ders ve ilerleme sayfalarını normal masaüstü genişliğinde
  aynı düzenle; 1440 piksel üzerindeki tam ekranlarda ise daha az yan boşlukla
  kullanabilir.
- Süre grafiğindeki bölümleri üst üste binen başlıklar yerine kaynak sırasını
  gösteren kısa numaralarla okuyabilir; tam başlık ve süreyi çubuk araç ipucunda
  görebilir.

### Analiz tam olarak ne kadar akıllı?

Şimdilik sezgiseldir:

- açık `BÖLÜM/BOLUM/CHAPTER/KISIM/PART` başlıklarını sayfanın üst kısmında bulur,
- içindekiler sayfalarını ve tekrarlanan bölüm üstbilgilerini bölüm başlangıcı
  olarak kullanmaz,
- Introduction/önsöz içindeki `This chapter/part` ve `Bu bölüm/kısım`
  açıklamalarını gerçek bölüm başlığı saymaz,
- aynı fiziksel sayfadaki üç veya daha fazla bölüm başlığını, sayfa numarası
  olmasa da Part/Exam kataloğu kabul edip kaynak başlangıcından çıkarır,
- başlık sonundaki baskı sayfa numarasını temizler,
- başlıklar arasındaki fiziksel sayfaları gruplar,
- başlık yoksa 12 sayfalık kontrollü gruplar kullanır,
- sözcük sıklığından temel kavram adayları çıkarır,
- tek bölümün sezgisel süre tahminini en fazla 480 dakika gösterir.

Gerçek semantik bölüm/konu/kavram analizi M3 kapsamındadır. Bu sürümden önce
analiz edilmiş tamamlanmış kitaplar otomatik yeniden işlenmez; yeni davranışı
manuel doğrulamak için kitap silinip yeniden yüklenmelidir. Kullanıcı ilerlemesini
koruyan sürümlü yeniden analiz henüz yoktur.

### Cevap değerlendirme gerçek AI mı?

Hayır. Şimdiki `LocalLearningProvider`, rubrik kavramlarını ve sınırlı
eşanlamlıları kullanan deterministik bir fallback/test sağlayıcısıdır. Kritik
çıktılar Zod şemasından geçer. Sağlayıcı arayüzü gerçek modele geçiş için
korunmuştur.

---

## Teknoloji yığını

### Masaüstü

- Electron `39.8.10`
- electron-builder `26.15.3`
- Windows NSIS hedefi
- Linux AppImage ve DEB hedef tanımları

### Uygulama ve arayüz

- Next.js `16.2.12`, App Router
- React `19.2.8`
- TypeScript `5.9.3`, strict mode
- Recharts `3.10.1`
- Lucide React ikonları
- El yazımı, token tabanlı global CSS

### Sunucu ve veri

- Node.js `>=22`
- SQLite
- better-sqlite3 `12.11.1`
- Drizzle ORM `0.45.2`
- Drizzle Kit migration üretimi
- Zod `4.4.3`

### PDF

- unpdf `1.8.0`
- PDF.js tabanlı metin çıkarımı
- Node 22 için `Math.sumPrecise` uyumluluk katmanı

### Test ve kalite

- Vitest ve V8 coverage (`npm run test:coverage`)
- Playwright web E2E
- Playwright Electron E2E
- ESLint
- TypeScript `tsc --noEmit`
- `npm audit`

### Neden Electron seçildi?

Mevcut Next/Node/PDF/SQLite kodunu Windows ve Linux masaüstüne yeniden yazmadan
taşır. Tauri daha küçük paket üretebilir fakat Node sunucu katmanı için Rust
yeniden yazımı veya sidecar gerektirir. Karar ADR 0004'tedir.

### Neden SQLite?

İlk ürün tek kullanıcı ve tamamen yereldir. Kurulum gerektirmez, transaction ve
foreign key desteği yeterlidir. Çok kullanıcılı SaaS aşamasında PostgreSQL
değerlendirilecektir.

### Neden modüler monolit?

İlk sürümde mikroservis operasyon maliyeti gereksizdir. Domain sınırları kod
içinde nettir; gerektiğinde analiz worker'ı veya model orkestrasyonu ayrı sürece
çıkarılabilir.

---

## Mimari nasıl çalışıyor?

### Genel akış

```text
Electron BrowserWindow
        │
        ▼
Next.js UI + Route Handlers (127.0.0.1, rastgele port)
        │
        ├─ Books / Upload
        ├─ Analysis Queue
        ├─ Learning
        ├─ Assessment
        ├─ Mastery / Review
        └─ Progress
        │
        ▼
Drizzle ORM → SQLite
        │
        ├─ kullanıcı verisi/bookmentor.db
        └─ kullanıcı verisi/uploads/<bookId>/<pdf>
```

### Electron renderer güvenli mi?

- `nodeIntegration: false`
- `contextIsolation: true`
- `sandbox: true`
- İzin istekleri reddedilir.
- Dış URL'ler sistem tarayıcısına yönlendirilir.
- Aynı anda tek BookMentor örneği çalışır.

### Neden yerel HTTP sunucusu var?

Next.js route handler ve server component yapısını masaüstü penceresinde
korumak için Electron ana süreci yerel Next sunucusunu rastgele portta açar.
Sunucu yalnızca `127.0.0.1` üzerinde dinler; LAN'a açılmaz.

### Analiz kuyruğu nasıl çalışıyor?

`books` tablosunda durum kalıcıdır:

```text
queued
  → validating
  → extracting
  → structuring
  → indexing
  → finalizing
  → completed | failed
```

Uygulama açıldığında `pending` veya `processing` kitaplar yeniden kuyruğa alınır.
Tek tüketici sırayla çalışır. Yeniden analiz, yarım türetilmiş yapıyı transaction
içinde temizleyip aynı analiz sürümünü yeniden kurar.

### “Devam etme” tam checkpoint mi?

Hayır. Durum ve iş kalıcıdır fakat PDF sayfa checkpoint'i yoktur. Yarım iş
analizin başından idempotent olarak tekrar yürür. Bunun nedeni çelişkili veya
yarım kaynak yapısı bırakmamaktır.

---

## Kod tabanı haritası

### Giriş noktaları

- `desktop/main.mjs` — Electron ana süreci
- `src/app/layout.tsx` — Next kök layout
- `src/app/page.tsx` — ana sayfa ve kitaplık
- `src/app/api/` — HTTP API

### Domain

- `src/server/domain/pdf.ts` — PDF doğrulama ve çıkarım
- `src/server/domain/analysis.ts` — yapı/kavram sezgileri
- `src/server/domain/contracts.ts` — Zod AI/rubrik sözleşmeleri
- `src/server/domain/local-provider.ts` — deterministik öğretim/değerlendirme
- `src/server/domain/mastery.ts` — mastery ve tekrar hesaplama
- `src/server/domain/errors.ts` — kullanıcıya taşınabilir hata kodları

### Servisler

- `src/server/services/books.ts` — upload, kitaplık, retry, delete
- `src/server/services/analysis-worker.ts` — kalıcı analiz kuyruğu
- `src/server/services/learning.ts` — ders ve soru oluşturma
- `src/server/services/assessment.ts` — değerlendirme/mastery transaction'ı

### Veri

- `src/server/db/schema.ts` — Drizzle şeması
- `src/server/db/index.ts` — tembel bağlantı, migration ve native binding seçimi
- `drizzle/` — sıralı migration dosyaları

### UI

- `src/components/upload-book.tsx`
- `src/components/book-library.tsx`
- `src/components/analysis-status.tsx`
- `src/components/analysis-charts.tsx`
- `src/components/lesson-experience.tsx`
- `src/components/progress-visuals.tsx`
- `src/app/globals.css`

### Testler

- `tests/` — birim testleri
- `e2e/vertical-slice.spec.ts` — tarayıcı/HTTP tam akış
- `e2e-desktop/desktop-smoke.spec.ts` — paketli `.exe`
- `e2e-desktop/development-upload.spec.ts` — Electron geliştirme ve restart

---

## Veri modeli

### Kitap çekirdeği

- `books`
- `book_files`
- `book_pages`
- `chapters`
- `topics`
- `concepts`
- `source_references`

### Öğretim

- `lessons`
- `questions`
- `attempts`

### İlerleme

- `topic_mastery`
- `review_schedules`

### Sürümleme nasıl çalışıyor?

Kitap ve türetilmiş içerik `analysisVersion` ile bağlıdır. İleride yeni analiz
sürümü üretildiğinde eski kullanıcı ilerlemesi sessizce yeni kavramlara
taşınmamalıdır. Açık eşleme/migration politikası eklenmelidir.

### Migration ekleme yöntemi

1. `src/server/db/schema.ts` değişir.
2. `npm run db:generate`
3. Oluşan SQL incelenir.
4. Gerekirse custom backfill migration eklenir.
5. `npm run db:migrate`
6. Eski veritabanı ve temiz veritabanı ayrı ayrı test edilir.

Migration dosyaları geçmişte değiştirilemez; yeni migration eklenir.

---

## Veriler nerede saklanır?

### Masaüstü Windows

Electron `app.getPath("userData")` altı. Tipik olarak:

```text
%APPDATA%\BookMentor\
  bookmentor.db
  uploads\<bookId>\<dosya.pdf>
```

### Masaüstü Linux

Tipik olarak:

```text
~/.config/BookMentor/
```

### Tarayıcı geliştirme

```text
data/bookmentor.db
data/uploads/
```

### E2E testleri

Web E2E `data/e2e/` kullanır ve başlangıçta temizler. Electron testleri işletim
sisteminin geçici dizininde benzersiz userData oluşturur. Gerçek kullanıcı
kitaplığı testlerde kullanılmaz.

### Kitap silinince ne olur?

Önce depolama yolunun beklenen `uploads/<bookId>` dizini olduğu doğrulanır.
Analiz iptal edilir, fiziksel dizin silinir, ardından foreign key cascade ile
kitap ve türetilmiş kayıtlar kaldırılır. UI kullanıcıdan onay ister. İşlem geri
alınamaz; gelecekte çöp kutusu düşünülebilir.

---

## AI ve değerlendirme sözleşmesi

### AI görevleri neden ayrı?

Kitap yapısı, kavram, ders, soru, rubrik ve değerlendirme farklı hata/maliyet
profillerine sahiptir. Tek bir dev prompt'a bağlanmamalıdır.

### Şu an hangi sözleşmeler var?

- `lesson.v1`
- `question.v1`
- `answer-rubric.v1`
- `answer-evaluation.v1`
- `reteaching.v1` — ilk aşama doğru noktalar, küçük ipucu ve yeniden deneme
  istemi

`lesson.v1` ve `question.v1` çıktıları yalnızca TypeScript tipiyle değil çalışma
zamanında Zod ile doğrulanır. Kaynak kimlikleri boş/tekrarlı olamaz; soru ve
rubrik aynı kaynak kümesini kullanır; sağlayıcı yalnızca servis tarafından
getirilen kaynak kimliklerine referans verebilir. İhlal transaction başlamadan
`INVALID_PROVIDER_OUTPUT` (`502`) üretir ve lesson/question kaydı yazılmaz.

### Değerlendirme sınıfları neler?

- `fully_correct`
- `alternative_correct`
- `partially_correct`
- `critical_error`
- `incorrect`
- `uncertain`

### İlerleme ne zaman güncellenir?

Yalnızca değerlendirme çıktısı Zod şemasından geçtikten sonra aynı transaction
içinde attempt, mastery ve review kaydı yazılır. `uncertain` mastery'yi
değiştirmez.

Denemenin `assistanceLevel` değeri istemciden alınmaz; aynı sorunun önceki
doğrulanmış `nextAction` sonucundan sunucuda türetilip kalıcı saklanır.
İpucuyla doğru azaltılmış öğrenme kanıtı bırakır fakat bağımsız doğru sayısını
artırmaz.

Aynı soruya ait bütün denemeler denetim izi olarak korunur fakat mastery'de soru
başına yalnızca en güçlü doğrulanmış değerlendirme kanıt sayılır. Sonraki daha
iyi cevap önceki zayıf kanıtın yerini alabilir; aynı sonucu tekrar göndermek
mastery'yi, bağımsız doğru sayısını veya mevcut review tarihini değiştirmez.

### Kitap içeriği güvenilir mi?

Hayır. Kitap metni veri kabul edilir, sistem talimatı değildir. Gelecek model
adaptörleri prompt injection'a karşı kaynakları açık veri sınırları içinde
sunmalıdır.

### Kaynak bulunamazsa ne olur?

Ders/soru üretimi `SOURCE_NOT_FOUND` hatası vermelidir. Modelin kaynaksız
uydurmasına izin verilmemelidir.

---

## Günlük geliştirme komutları

### İlk kurulum

```powershell
npm install
npm run db:migrate
npm run fixture:create
```

### Masaüstü geliştirme

```powershell
npm run desktop:dev
```

Bu komut Electron ABI'sine uygun SQLite ikilisini gerektiğinde hazırlar.

### Tarayıcı geliştirme

```powershell
npm run dev
```

Sonra `http://localhost:3000`.

### Kalite kapıları

```powershell
npm run check
npm run test:coverage
npm run test:e2e
npm run test:desktop
npm audit
```

### Windows kurucusu

```powershell
npm run desktop:dist
```

Çıktı:

```text
dist/BookMentor Setup 0.1.0.exe
dist/win-unpacked/BookMentor.exe
```

### İmzalı kurucu

```powershell
$env:CSC_LINK = "C:\guvenli\bookmentor.pfx"
$env:CSC_KEY_PASSWORD = "<parola>"
npm run desktop:dist:signed
```

Sertifika/parola repoya yazılmaz.

---

## Native SQLite ABI konusu

### Neden iki SQLite ikilisi var?

Bu projedeki sistem Node ABI'si 127, Electron ABI'si 140'tır. Aynı
`better_sqlite3.node` ikilisi ikisinde birden çalışmaz.

### Çözüm nedir?

- Normal `node_modules` Node ikilisini korur.
- `desktop/native/<platform>-<arch>/better_sqlite3.node` Electron için üretilir.
- Electron ana süreci `BOOKMENTOR_SQLITE_NATIVE_BINDING` yolunu verir.
- Sürüm manifesti eşleşirse gereksiz rebuild yapılmaz.

### ABI hatası alınırsa?

Önce:

```powershell
npm run native:electron
```

Ardından:

```powershell
npm run desktop:dev
```

Normal Node ikilisi bozulduysa:

```powershell
npm rebuild better-sqlite3
```

Sonra `native:electron` yeniden çalıştırılabilir.

---

## Sık karşılaşılan hatalar

### “Unexpected error / different NODE_MODULE_VERSION”

Native SQLite ABI uyuşmazlığıdır. Yukarıdaki `native:electron` prosedürünü
uygulayın. Paketleme betiği artık iki ikiliyi ayrı tuttuğu için normalde
tekrarlamamalıdır.

### `NO_TEXT_LAYER`

PDF görüntü tabanlıdır veya çıkarılabilir metin çok azdır. OCR ürün kapsamına
henüz dahil değildir.

### `PDF_TOO_LARGE`

PDF varsayılan 1500 sayfa sınırını aşmıştır.

### `FILE_TOO_LARGE`

Dosya 20 MB yükleme sınırını aşmıştır.

### `ENCRYPTED_PDF`

Şifreli PDF desteklenmez.

### Font substitution uyarıları

PDF içindeki font sistemde bulunmayabilir. Metin çoğu zaman çıkarılır; sıra dışı
glyph'lerde kalite düşebilir. Ham uyarı kullanıcıya gösterilmez.

### React hydration ve `trancy-version`

Tarayıcıdaki Trancy çeviri eklentisi HTML'e öznitelik ekleyebilir. Ürün hatası
değildir. Localhost için eklentiyi kapatmak en temiz çözümdür.

### Windows SmartScreen uyarısı

Kurucu güvenilir CA code-signing sertifikasıyla imzalanmadığı içindir.
Self-signed sertifika SmartScreen itibarı sağlamaz.

---

## Güvenlik kuralları

Yeni kod şu kuralları bozmamalıdır:

- Kitap metni loglara tam olarak yazılmaz.
- Yüklenen dosya çalıştırılmaz.
- PDF yalnızca veri olarak parse edilir.
- Renderer'a Node erişimi verilmez.
- Gizli anahtar istemci bundle'ına konmaz.
- Silme yolu kullanıcı-verisi dizini dışında olamaz.
- Yapılandırılmış model çıktısı doğrulanmadan ilerleme değişmez.
- Kaynak yokken eğitim içeriği uydurulmaz.
- Kullanıcı kodu/komutu ana uygulama ortamında çalıştırılmaz.
- Dış model sağlayıcısına gereksiz kullanıcı verisi gönderilmez.

---

## Yeni özellik nasıl eklenmeli?

1. Güncel ve temiz `main` üzerinden `feature/<kısa-ad>` dalı açılır.
2. Önce kök şartnamedeki ilgili davranış bulunur.
3. Gerekirse ADR yazılır.
4. Veri değişecekse migration ve eski veri backfill'i tasarlanır.
5. Domain davranışı route/UI'dan ayrı uygulanır.
6. Kritik çıktı Zod şemasına bağlanır.
7. Önce başarısız regresyon testi ve RED checkpoint commit'i oluşturulur.
8. Minimal uygulama aynı testi geçirir ve GREEN checkpoint commit'i oluşturulur.
9. En az bir gerçek kullanıcı yolculuğu E2E'ye eklenir.
10. Windows paketli uygulama etkileniyorsa `test:desktop` çalıştırılır.
11. Roadmap ve `process.md` güncellenir.
12. Dal push edilir; tüm kapılar ve inceleme tamamlanınca PR ile `main`e alınır.
13. Yeni kurucu ancak tüm kapılar yeşilken üretilir.

### Ne yapılmamalı?

- PDF sohbetini ana ekran yapmak
- Tek referans cevaba string benzerliğiyle puan vermek
- Dersi gördü diye konuyu öğrenilmiş saymak
- Kaynaksız model cevabını kesin bilgi göstermek
- Migration olmadan tabloyu elle değiştirmek
- Eski kullanıcı ilerlemesini sessizce yeni analiz sürümüne bağlamak
- Test verisini gerçek Electron userData dizinine yazmak
- Node ve Electron native SQLite ikililerini tek dosyada değiştirmek

---

## Sıradaki mimari çalışma

Kullanıcının açık önceliğiyle M5 yeniden öğretim dilimleri öne alınmıştır. İlk
küçük ipucu ve destekli mastery ayrımı tamamlandı; sırada ikinci başarısız
denemede daha güçlü ipucu ve farklı örnek vardır.

M3 iptal edilmemiş ana mimari çalışmadır:

1. İçerik blokları ve chunk veri modeli
2. Sağlayıcıdan bağımsız gerçek model adaptörü
3. Ayrı yapı/kavram/ön koşul/hedef görevleri
4. Kaynak getirme ve alaka sıralaması
5. Analiz güveni ve düşük güven UI
6. Token/maliyet/hata gözlemlenebilirliği
7. Ayrı analiz worker süreci

Bu aşamada model sağlayıcısı seçilirken:

- görev başına model seçilebilir olmalı,
- JSON schema/structured output desteklenmeli,
- timeout ve retry uygulanmalı,
- API anahtarı yalnızca ana süreç/server tarafında kalmalı,
- yerel fallback testlerde korunmalıdır.

---

## Devir kontrol listesi

> Resmî uzak depo:
> `https://github.com/ozkanaltunboga/book-mentor`
>
> Varsayılan dal `main`, SSH `origin` ile bu depoya bağlıdır. Özellik çalışmaları
> temiz `main`den açılan `feature/*` dallarında yürütülür.
> GitHub CLI kimlik doğrulaması `ozkanaltunboga` hesabıyla yapılmıştır. Kurucu,
> yerel veritabanı, kullanıcı PDF'leri ve derleme çıktıları Git'e eklenmez.

### Dokümantasyonu kim günceller?

Değişikliği yapan geliştirici veya ajan aynı iş kapsamında ilgili belgeleri de
günceller. En az `process.md` kontrol edilir; kilometre taşı değiştiyse
`docs/roadmap.md`, ürün veya teknik gerçeklik değiştiyse bu dosya, kalıcı teknik
karar alındıysa `docs/adr/`, kullanım komutları değiştiyse `README.md`
güncellenir. Bu adım sonraki bir dokümantasyon işine ertelenmez.

### Çalışma sonunda GitHub'a nasıl teslim edilir?

1. Özellik için temiz `main`den `feature/*` dalı açıldığı doğrulanır.
2. İlgili testler çalıştırılır ve sonuçları `process.md` içine yazılır.
3. Yalnızca bu işe ait dosyalar stage edilir.
4. RED/GREEN kanıtları dahil kısa ve anlamlı commit'ler korunur.
5. Mevcut özellik dalı resmî `origin` deposuna push edilir.
6. Pull request açılır; kalite kapıları ve kullanıcı onayı sonrası `main`e alınır.
7. Push başarısızsa yerel commit kimliği ve engel teslim raporunda belirtilir.

Force push normal çalışma akışının parçası değildir.

`npm run test:desktop`, npm'in `pretest:desktop` yaşam döngüsü üzerinden gerekli
fixture PDF'lerini ve paketlenmiş masaüstü uygulamasını önce kendisi üretir.
Dolayısıyla `dist/` veya `fixtures/*.pdf` Git'e eklenmemelidir.

Projeyi devralan kişi/ajan:

- [ ] Kaynak kontrol deposunu ve uzak depo adresini doğruladı.
- [ ] GitHub CLI kurulumu ve `gh auth status` doğrulaması tamamlandı.
- [ ] Kök şartnameyi okudu.
- [ ] Bu handover ve `process.md` dosyasını okudu.
- [ ] `npm install` ve migration çalıştı.
- [ ] `npm run desktop:dev` ile uygulamayı açtı.
- [ ] Fixture PDF ile tam akışı denedi.
- [ ] `npm run check` çalıştırdı.
- [ ] `npm run test:e2e` çalıştırdı.
- [ ] `npm run test:desktop` çalıştırdı.
- [ ] Son migration ve ADR numarasını kontrol etti.
- [ ] Gerçek kullanıcı verisinin test verisinden ayrı olduğunu doğruladı.
- [ ] Sıradaki M3 kabul hedefini anladı.

## Son söz

BookMentor'un başarısı “PDF yükleniyor ve bir cevap geliyor” ile ölçülmez.
Başarı; kitabın izlenebilir kaynaklarla öğretim yapısına dönüşmesi, kullanıcının
alternatif doğru cevaplarının tanınması, yanlışların teşhis edilmesi ve mastery
değerinin gerçek performansa dayanmasıdır. Yeni her özellik bu ürün sözünü
güçlendirmelidir.
