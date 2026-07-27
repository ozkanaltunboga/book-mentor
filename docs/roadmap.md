# BookMentor yol haritası

Son doğrulama: 2026-07-27

Bu dosya ürün şartnamesini değiştirmez. Normatif kapsam
`bookmentor_codex_devir_dokumani.md` dosyasındadır. Buradaki amaç gerçek kod
durumunu ve uygulanma sırasını göstermektir.

## Durum göstergeleri

- ✅ Tamamlandı ve otomatik testle doğrulandı
- 🟡 Kısmen var; üretim hedefi için genişletilmeli
- ⬜ Başlanmadı

## M0 — Masaüstü ve yerel veri temeli

- ✅ Windows/Linux hedefli Electron masaüstü kabuğu
- ✅ Yalnızca loopback adresinde çalışan gömülü Next.js sunucusu
- ✅ Yerel SQLite ve Drizzle migration sistemi
- ✅ Windows NSIS kurucusu ve özel uygulama ikonu
- ✅ Node/Electron için ayrı native SQLite ABI yönetimi
- ✅ Windows paketli uygulama smoke testi
- 🟡 Linux AppImage/DEB yapılandırması var; Linux CI üzerinde henüz doğrulanmadı
- 🟡 Kod imzalama hattı hazır; güvenilir yayıncı sertifikası sağlanmadı
- ⬜ Otomatik güncelleme
- ⬜ Kullanıcı kontrollü yedekleme ve geri yükleme

## M1 — İlk çalışan dikey dilim

- ✅ PDF yükleme, imza/boyut/sayfa/metin katmanı kontrolleri
- ✅ Sayfa metadata'sıyla metin çıkarma
- ✅ Basit bölüm, konu ve kavram analizi
- ✅ Kaynak referanslarının kalıcı saklanması
- ✅ Grafiksel analiz panosu
- ✅ Kaynaklı mikro ders
- ✅ `lesson.v1` ve `question.v1` çıktılarında runtime Zod, rubrik-kaynak
  tutarlılığı ve getirilen kaynak kümesi sınırı
- ✅ Açık uçlu soru ve rubrik
- ✅ Şema doğrulamalı cevap değerlendirme
- ✅ `alternative_correct` desteği
- ✅ Hâkimiyet ve tekrar güncellemesi
- ✅ Kalıcı ilerleme ekranı
- ✅ Tam E2E kullanıcı yolculuğu

## M2 — Günlük kullanılabilir kitaplık ve sağlam analiz yaşam döngüsü

- ✅ Ana ekranda kalıcı kitaplık
- ✅ Kaldığın yerden devam et
- ✅ Kalıcı analiz aşaması ve yüzdesi
- ✅ Tek tüketicili yerel analiz kuyruğu
- ✅ Uygulama açılışında `pending/processing` işleri yeniden başlatma
- ✅ Başarısız analiz için Türkçe hata, yeniden deneme
- ✅ PDF ve türetilmiş verilerle güvenli kitap silme
- ✅ Mevcut veriyi yeni analiz durumuna taşıyan migration
- ✅ Başlıklar arasındaki sayfaları aynı bölümde gruplama
- ✅ İçindekiler, sayfa numarasız bölüm katalogları ve anlatı biçimindeki bölüm
  referanslarını dışlama; baskı sayfa numarasını temizleme ve tekrarlanan bölüm
  üstbilgilerini tekilleştirme
- ✅ Bölüm süre tahminini 480 dakikalık aykırı değer sınırıyla koruma
- 🟡 Yeniden başlatma idempotenttir fakat sayfa seviyesinden değil analiz
  sürümünün başlangıcından devam eder
- 🟡 Ağır PDF çıkarımı aynı uygulama sürecindedir; ayrı worker sürecine taşınmalı

## M3 — Analiz zekâsı ve gerçek RAG

- ⬜ Sağlayıcıdan bağımsız gerçek yapılandırılmış model adaptörü
- ⬜ Analiz, öğretim, soru ve değerlendirme için ayrı sağlayıcı görevleri
- ⬜ Paragraf/tablo/kod/uyarı türlerine göre kaynak bloklama
- ⬜ Aranabilir chunk indeksi ve alaka sıralaması
- 🟡 Sezgisel fallback içindekiler/üstbilgi/sayfa numarası gürültüsüne karşı
  sağlamlaştırıldı; gerçek bölüm/alt başlık hiyerarşisi henüz yok
- ⬜ Bir bölüm içinde birden fazla konu ve mikro konu
- ⬜ Kavram, ilişki, ön koşul ve öğrenme hedefi çıkarımı
- ⬜ Kritik bilgi, istisna ve çelişki adayı çıkarımı
- ⬜ Analiz güven puanı ve düşük güven inceleme ekranı
- ⬜ Prompt injection test paketi
- ⬜ Token, süre, yeniden deneme, hata ve maliyet gözlemlenebilirliği

M3 kabul hedefi:

> Gerçek bir teknik kitapta bölüm/konu yapısı sayfa gruplamasından bağımsız
> çıkarılır; her kavram ve hedef kaynak sayfalarına bağlıdır; geçersiz model
> çıktısı veritabanına işlenmez; sağlayıcı kapalıyken yerel fallback çalışır.

## M4 — Kullanıcı amacı, seviye ve öğrenme yolu

- ⬜ Öğrenme amacı ve günlük süre seçimi
- ⬜ Kullanıcının kendi seviyesini seçmesi
- ⬜ Uyarlanabilir yerleştirme testi
- ⬜ Bilgi, uygulama ve analiz düzeylerinin ayrı ölçülmesi
- ⬜ Güçlü/zayıf konu haritası
- ⬜ Önerilen başlangıç noktası
- ⬜ Orijinal sıra ve önerilen sıra karşılaştırması
- ⬜ Kullanıcının sıralamayı değiştirmesi ve ön koşul uyarısıyla atlama

## M5 — Adaptif ders ve yeniden öğretim

- 🟡 Kaynaklı mikro ders, örnek ve açık uçlu soru var
- ✅ Destekli deneme sunucuda türetilip kalıcı saklanıyor; ipucuyla doğru
  bağımsız kanıt sayılmıyor
- ⬜ Çoktan seçmeli, doğru/yanlış, senaryo, hata bulma ve uygulama soruları
- 🟡 Dört aşamalı ipucu/yeniden öğretimin ilk küçük ipucu aşaması ve destekli
  yeniden deneme var; aşama 2–4 yok
- ⬜ Anlatım biçimi seçimi
- ⬜ Dinamik zorluk artırma/düşürme
- ⬜ Sürekli yanlışta ön koşul kontrolü
- ⬜ Kritik hatalı cevap için ayrı öğretim yolu
- ⬜ Kullanıcının öğrenmeden ilerlemesi fakat konunun öğrenilmiş sayılmaması

## M6 — Hâkimiyet ve aralıklı tekrar

- ✅ Konu bazlı içerik ilerlemesi ve bilgi hâkimiyeti ayrımı
- ✅ Hatırlama güveni ve basit tekrar tarihi
- ✅ Bağımsız doğru ve kritik hata sayacı
- ✅ Aynı sorunun tekrarlarını tek mastery kanıtı sayma; daha iyi cevabın önceki
  zayıf kanıtın yerini alması ve etkisiz tekrarın review tarihini değiştirmemesi
- 🟡 İlk tekrar aralıkları var; tam tekrar oturumu yok
- ⬜ Farklı gün bağımsız doğru koşuluyla `%80` öğrenildi kuralı
- ⬜ Tekrar merkezi
- ⬜ Review performansına göre aralık değiştirme
- ⬜ Ders/tekrar geçmişi ve zaman içindeki mastery serisi

## M7 — Görsel öğrenme yolculuğu

- ✅ Analiz yoğunluk ve zorluk grafikleri
- ✅ İçerik/hâkimiyet kartları, radar ve ısı haritası temeli
- ✅ Azaltılmış hareket tercihi
- ✅ Ana ekran, analiz, ders ve ilerleme sayfalarının 1440 piksel üzerindeki
  geniş ekranlarda kontrollü akışkan yerleşimi
- ✅ Yoğun süre grafiğinde kısa sıra etiketleri, tam başlıklı araç ipucu ve
  otomatik etiket seyreltme
- 🟡 Öğrenme yolu liste/görsel hibritidir; tam kavram/ön koşul grafiği değildir
- ⬜ Etkileşimli kavram ağı
- ⬜ Ön koşul grafiği
- ⬜ Zaman içindeki hâkimiyet grafiği
- ⬜ Haftalık çalışma, tekrar başarısı ve hedefe kalan yol
- ⬜ Günlük hedef, tutarlılık ve anlamlı başarı kartları

## M8 — Üretim sağlamlaştırması

- 🟡 Dosya, kaynak yolu ve renderer izolasyonu uygulanıyor
- 🟡 Kalıcı durum ve hata kodları var; merkezi telemetry yok
- ⬜ Ayrı analiz worker süreci, heartbeat ve lease
- ⬜ Veritabanı bütünlük kontrolü ve otomatik yedek
- ⬜ Linux CI paketleme ve E2E
- ⬜ Güvenilir Windows code-signing sertifikası
- ⬜ Otomatik güncelleme kanalı
- ⬜ Büyük/karmaşık PDF performans benchmark'ları
- ⬜ Erişilebilirlik otomasyon testleri

## Uygulama sırası

Kullanıcının açık talimatıyla M5 adaptif öğretim M3 öncesinde küçük, testli
vertical slice'lar halinde öne alınmıştır. Güncel M5 alt sırası:

1. ✅ İlk eksik/yanlış cevapta küçük ipucu ve destekli kanıt ayrımı
2. İkinci başarısız denemede daha güçlü ipucu ve farklı örnek
3. Üçüncü başarısız denemede anlatım biçimini değiştirme
4. Dördüncü başarısız denemede gerekçeli cevap ve yeni benzer soru
5. Sürekli yanlışta ön koşul kontrolü ve kritik hata yolu

M3 iptal edilmemiştir. M5 dilimleri sonrasında önerilen M3 alt sırası:

1. ✅ Gerçek PDF sezgisel yapı sağlamlaştırması
2. Kaynak bloklama ve sürümlü chunk tablosu
3. Sağlayıcı arayüzü ile yapılandırılmış gerçek model adaptörü
4. Bölüm/konu/kavram/ön koşul/hedef görevleri ve düşük güven incelemesi
5. RAG getirme ve kaynak güvenliği
6. Analiz güveni ve gözlemlenebilirlik
7. Ayrı analiz worker süreci

M3 bitmeden yerleştirme testi veya gelişmiş oyunlaştırmaya geçilmemelidir;
adaptif öğretim ise kullanıcının açık önceliğiyle ayrı dikey dilimler halinde
ilerler.
