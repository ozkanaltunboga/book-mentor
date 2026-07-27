# Mimari

BookMentor, Electron masaüstü kabuğu içinde çalışan; sunucu tarafı domain
servisleri ve ince HTTP/UI katmanları bulunan modüler bir monolittir.

```text
UI / Route Handlers
  ├─ books: doğrulama, PDF çıkarımı, sürümleme
  ├─ analysis: bölüm/konu/kavram ve kaynak indeksleme
  ├─ learning: kaynak getirme, mikro ders ve soru
  ├─ assessment: rubrik + yapılandırılmış değerlendirme + yeniden öğretim aşaması
  ├─ mastery: hâkimiyet ve tekrar planlama
  └─ progress: salt-okunur görünüm modelleri
         │
      SQLite / Drizzle
```

Electron uygulaması gömülü Next.js sunucusunu yalnızca `127.0.0.1` üzerinde
rastgele bir portta başlatır. Renderer doğrudan Node erişimi almaz. Kalıcı veriler
işletim sisteminin uygulamaya ayırdığı kullanıcı verisi dizininde tutulur.
Node geliştirme süreçleri ile Electron farklı native ABI kullandığından SQLite
ikilileri platform/çalışma zamanı bazında ayrıdır; seçim masaüstü ana sürecinin
verdiği güvenilir yerel dosya yolu üzerinden yapılır.

PDF ikilisi ve metni güvenilmeyen girdidir. Boyut, `%PDF-` imzası, sayfa
üst sınırı ve çıkarılan metin eşiği kontrol edilir. Ham kitap metni uygulama
günlüklerine yazılmaz. Kaynak getirme kitap/sürüm/konu sınırındadır.

Analiz durumları `pending → processing → completed|failed` olarak kalıcıdır.
Uygulama içindeki tek tüketicili kuyruk, yarım işleri açılışta yeniden başlatır;
yeniden deneme aynı kitap sürümü üzerinde idempotenttir. HTTP yükleme isteği
analizi beklemeden `202` döner. Değerlendirme servisi destekli denemeyi istemci
beyanından değil, aynı sorunun önceki doğrulanmış eyleminden türetir; böylece
mastery kanıtının bağımsızlığı sunucu sınırında korunur. PDF çıkarımı hâlen aynı
Node sürecinde
çalıştığından CPU yoğun işler için ayrı worker süreci sonraki mimari adımdır.
