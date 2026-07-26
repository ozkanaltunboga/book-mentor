# BookMentor — Ürün Tasarımı ve Codex Devir Dokümanı

## 1. Projenin Özeti

BookMentor, kullanıcının yüklediği bir kitabı yalnızca özetleyen veya kitap hakkında soru cevaplayan bir uygulama değildir.

Ürünün amacı:

> Bir kitabı yapılandırılmış bir öğrenme sistemine dönüştürmek, kullanıcıyı adım adım eğitmek, gerçekten öğrenip öğrenmediğini ölçmek, eksiklerini tespit etmek ve kitabın tamamına hâkim olana kadar kişiselleştirilmiş bir öğrenme yolculuğu sunmaktır.

Sistem kitabı sürekli tek parça hâlinde yapay zekâ bağlamında tutmaya çalışmaz. Kitabı analiz eder, yapılandırır, indeksler ve ihtiyaç duyulan doğru bölümü kaynaklarıyla getirir.

Geçici ürün adı: **BookMentor**

---

## 2. Temel Ürün İlkeleri

1. **PDF sohbet uygulaması olmayacak.**
   Ana değer önerisi sohbet değil, öğrenme motorudur.

2. **Okumak ile öğrenmek ayrı ölçülecek.**
   Kullanıcının içeriği görmesi, konuyu öğrendiği anlamına gelmez.

3. **Tek bir örnek cevaba göre değerlendirme yapılmayacak.**
   Cevap; amaç, teknik doğruluk, gerekli koşullar, kritik kavramlar ve hatalar üzerinden değerlendirilecek.

4. **Yanlış cevap cezalandırılmayacak; teşhis edilecek.**
   Sistem yanlışın nedenini anlamaya çalışacak ve öğretim yöntemini değiştirecek.

5. **Kitap temel kaynak olacak.**
   Her önemli bilgi bölüm, sayfa veya içerik bloğu ile kaynaklandırılacak.

6. **Alternatif doğru cevaplar kabul edilecek.**
   Kitaptakinden farklı ama geçerli çözümler, “alternatif ama doğru” olarak işaretlenecek.

7. **Yapay zekâ çıktıları şema doğrulamasından geçecek.**
   Kritik iş akışlarında serbest metin yerine doğrulanabilir yapılandırılmış çıktılar kullanılacak.

8. **Kullanıcı kontrolü korunacak.**
   Sistem öneriler sunacak fakat kullanıcı isterse sıralamayı değiştirebilecek veya eksik konuyu şimdilik geçebilecek.

9. **Motivasyon tasarımı çocukça olmayacak.**
   Arayüz modern, profesyonel, hareketli ve heveslendirici olacak; aşırı oyunlaştırmadan kaçınılacak.

10. **Türkçe öncelikli, çok dile hazır olacak.**

---

## 3. İlk Hedef Kullanıcı

İlk sürüm:

- Tek kullanıcılı web uygulaması
- Türkçe arayüz
- Metin katmanı bulunan PDF kitaplar
- Teknik ve kavramsal kitaplarda kullanılabilir genel eğitim motoru
- Yerel geliştirme ve kolay kurulum
- Daha sonra çok kullanıcılı SaaS yapısına genişletilebilir mimari

İlk sürümde taranmış, yalnızca görüntüden oluşan PDF’ler otomatik olarak tespit edilecek ve kullanıcıya OCR desteğinin henüz bulunmadığı açıkça bildirilecek.

---

## 4. Ana Yapay Zekâ Rolleri

### Öğretmen

- Konuyu kısa ve anlaşılır anlatır.
- Kullanıcı seviyesine göre anlatım yoğunluğunu değiştirir.
- Benzetme, tablo, örnek, teknik anlatım veya basitleştirilmiş anlatım kullanabilir.
- Kitaptaki bilgiyi temel alır.

### Sınavcı

- Öğrenme hedeflerine uygun sorular üretir.
- Açık uçlu, çoktan seçmeli, doğru/yanlış, senaryo, hata bulma ve uygulama soruları kullanır.
- Cevapları rubriğe göre değerlendirir.
- Alternatif doğru cevapları tanıyabilir.

### Koç

- İlerlemeyi takip eder.
- Zayıf alanları belirler.
- Tekrar zamanlarını planlar.
- Günlük hedef ve sıradaki en doğru adımı önerir.
- Motive edici ama gerçekçi geri bildirim verir.

---

## 5. Uçtan Uca Kullanıcı Akışı

1. Kullanıcı uygulamayı açar.
2. Yeni kitap yükler veya kaldığı kitaba devam eder.
3. PDF metni, sayfaları ve başlık yapısı çıkarılır.
4. Kitap analiz edilir.
5. Grafiksel analiz panosu gösterilir.
6. Kullanıcı öğrenme amacını seçer.
7. Günlük ayırabileceği süreyi seçer.
8. Seviyesini seçer veya “Seviyemi test ederek belirlemek istiyorum” seçeneğini kullanır.
9. Sistem kitap ve kullanıcı için kişisel öğrenme planı hazırlar.
10. Kullanıcı önerilen öğrenme yolunu görür.
11. Ders mikro konular hâlinde başlar.
12. Kısa anlatım, örnek, soru ve değerlendirme döngüsü uygulanır.
13. Hâkimiyet ve hatırlama güveni güncellenir.
14. Ders sonunda mini sonuç ekranı gösterilir.
15. Tekrarlar planlanır.
16. Kullanıcı ilerleme ve öğrenme haritalarından gelişimini takip eder.

---

## 6. Kitap Yükleme ve Analiz Süreci

### Desteklenen ilk format

- PDF, metin katmanı bulunan dosyalar

### Gelecek sürümler

- EPUB
- DOCX
- TXT
- OCR ile taranmış PDF
- Görsel, şema ve grafiklerin daha derin analizi

### Analiz hattı

1. Dosya doğrulama
2. Zararlı veya bozuk dosya kontrolü
3. Metin ve sayfa çıkarma
4. Başlık ve bölüm tespiti
5. Paragraf, tablo, kod bloğu, açıklama ve uyarı ayrımı
6. Fiziksel kitap yapısının çıkarılması
7. Anlamsal konu yapısının çıkarılması
8. Kavramların tespiti
9. Kavram ilişkilerinin kurulması
10. Ön koşulların tespiti
11. Öğrenme hedeflerinin üretilmesi
12. Kritik bilgi ve istisnaların tespiti
13. Olası çelişkilerin işaretlenmesi
14. Soru adaylarının ve rubriklerin üretilmesi
15. Tekrar kartlarının oluşturulması
16. İçeriğin aranabilir ve kaynaklandırılabilir şekilde indekslenmesi

### Her içerik parçasında korunacak metadata

- Kitap kimliği
- Bölüm
- Alt başlık
- Sayfa numarası veya sayfa aralığı
- İçerik türü
- Kaynak metin
- Kavram etiketleri
- Önem seviyesi
- Analiz güven puanı

---

## 7. Kitap Öğrenme Modeli

Bir kitap analizden sonra şu yapıya dönüşür:

- Kitap
- Bölümler
- Konular
- Mikro konular
- Kavramlar
- Kavram ilişkileri
- Ön koşullar
- Öğrenme hedefleri
- Kritik bilgiler
- İstisnalar
- Olası çelişkiler
- Örnekler
- Sorular
- Değerlendirme rubrikleri
- Uygulamalı görevler
- Tekrar kartları
- Kaynak parçaları

Kitabın iki ayrı sırası tutulmalıdır:

- Kitabın orijinal sırası
- Sistem tarafından önerilen öğrenme sırası

Kullanıcı bu sıralardan birini seçebilmeli veya sıralamayı kendisi değiştirebilmelidir.

---

## 8. Kitap Analiz Panosu

Analiz sonucu yalnızca düz metin olarak gösterilmemelidir.

### Genel özet kartları

- Bölüm sayısı
- Konu sayısı
- Kavram sayısı
- Öğrenme hedefi sayısı
- Soru adayı sayısı
- Uygulama sayısı
- Kritik bilgi sayısı
- Tahmini öğrenme süresi

### Etkileşimli grafikler

- Bölüm yoğunluğu çubuk grafiği
- İçerik türü halka grafiği
- Zorluk dağılımı
- Kritik bilgi ve risk haritası
- Kavram ağı
- Ön koşul grafiği
- Kitabın orijinal sırası ile önerilen öğrenme sırası karşılaştırması
- Analiz güven grafiği

Grafiklerdeki her öğe tıklanabilir olmalıdır. Kullanıcı ilgili bölüme, kavrama, kritik bilgiye veya düşük güvenli analize gidebilmelidir.

---

## 9. Kullanıcı Seviye Belirleme

Seçenekler:

- Hiç bilmiyorum
- Temel bilgim var
- Orta seviyedeyim
- İleri seviyedeyim
- Seviyemi test ederek belirlemek istiyorum

### Uyarlanabilir yerleştirme testi

- Temel soruyla başlar.
- Doğru cevaplarda zorluk artar.
- Eksik cevaplarda aynı seviyede başka soru veya ipucu gelir.
- Art arda yanlış cevaplarda zorluk düşer.
- Test yalnızca tek genel seviye üretmez.

Sonuçta gösterilecekler:

- Genel seviye
- Bilgi düzeyi
- Uygulama düzeyi
- Analiz düzeyi
- Konu bazlı güçlü alanlar
- Konu bazlı zayıf alanlar
- Önerilen başlangıç noktası

---

## 10. Ders Motoru

Her ders mikro konulara bölünmelidir.

### Temel döngü

1. Öğrenme hedefini göster
2. Kısa anlat
3. Örnek sun
4. Anlama sorusu sor
5. Cevabı değerlendir
6. Gerekirse ipucu ver
7. Gerekirse öğretim yöntemini değiştir
8. Benzer örnekle tekrar ölç
9. Mikro konu hâkimiyetini güncelle
10. Sonraki mikro konuya geç veya tekrara ekle

### Kullanıcının seçebileceği anlatım biçimleri

- Örnek göster
- Başka şekilde anlat
- Benzetmeyle anlat
- Görsel mantıkla anlat
- Gerçek hayat senaryosu ver
- Daha teknik anlat
- Çok daha basit anlat
- Beni test et

### Soru zorluk seviyeleri

1. Hatırlama
2. Anlama
3. Uygulama
4. Analiz
5. Değerlendirme veya üretme

### Dinamik zorluk

- Art arda iki bağımsız doğru cevap: zorluğu artır
- Eksik cevap: aynı seviyede kal ve eksik noktayı buldur
- Bir yanlış: aynı seviyede farklı soru
- Art arda iki yanlış: zorluğu düşür ve yeniden öğret
- Sürekli yanlış: ön koşul bilgiyi kontrol et

---

## 11. Yanlış ve Eksik Cevap Davranışı

### İlk eksik veya yanlış cevap

- Doğru bulunan kısmı belirt
- Küçük ipucu ver
- Cevabı tamamlamasını iste

### İkinci başarısız deneme

- Daha güçlü ipucu ver
- Seçenekleri azalt
- Aynı kavramı farklı örnekle sor

### Üçüncü başarısız deneme

- Öğretim biçimini değiştir
- Benzetme, tablo veya çok basit örnek kullan
- Ön koşul bilgisini kontrol et

### Dördüncü başarısız deneme

- Doğru cevabı ve gerekçesini açıkla
- Hemen yeni ve benzer bir örnek sor
- Konuyu zayıf alan ve yakın tekrar olarak işaretle

Kullanıcı konuya hâkim olmadan ilerlemek isterse sistem izin vermeli fakat konuyu öğrenilmiş göstermemelidir.

---

## 12. Çoklu Doğru Cevap ve Değerlendirme Rubriği

Bir açık uçlu soru tek bir referans cevapla karşılaştırılmamalıdır.

Her soru ile birlikte şu bilgiler üretilmelidir:

- Sorunun amacı
- Beklenen temel kavramlar
- Gerekli koşullar
- Bilinen doğru cevap örnekleri
- Alternatif geçerli yöntemler
- Kısmen doğru cevaplar
- Küçük hatalar
- Kritik hatalar
- Güvenlik veya mantık riski taşıyan hatalar
- Puanlama ölçütleri
- Kitaptaki kaynaklar

### Cevap sınıfları

1. Tam doğru
2. Alternatif ama doğru
3. Kısmen doğru veya eksik
4. Doğru bölümler içeriyor ancak kritik hata var
5. Yanlış
6. Değerlendirmek için yetersiz veya belirsiz

### Örnek puan bileşenleri

- Temel amacı karşılaması
- Teknik veya kavramsal doğruluk
- Gerekli koşulları karşılaması
- Gerekçenin doğruluğu
- Kritik yanlış içermemesi

### Değerlendirme katmanları

1. Kural ve rubrik kontrolü
2. Yapay zekâ ile anlamsal değerlendirme
3. Mümkün ve güvenliyse gerçek ortam veya test ile doğrulama

MVP’de:

- Kavramsal cevaplar: kaynak + rubrik + yapay zekâ
- Matematiksel cevaplar: mümkünse deterministik hesaplama
- Kod cevapları: statik kontrol ve test şeması hazırlığı
- Zararlı komutlar veya kullanıcı kodu doğrudan ana sistemde çalıştırılmamalı

### Yapılandırılmış değerlendirme çıktısı

Değerlendirme servisi en az şu alanları üretmelidir:

```json
{
  "classification": "alternative_correct",
  "score": 90,
  "correct_points": [],
  "missing_points": [],
  "incorrect_points": [],
  "critical_errors": [],
  "source_scope": "book_and_general_knowledge",
  "feedback": "",
  "next_action": "advance"
}
```

Çıktı şema doğrulamasından geçmeden kullanıcı ilerlemesine işlenmemelidir.

---

## 13. Kitap Modları

### Sadece Kitap Modu

- Cevap ve anlatımlar yalnızca yüklenen kitaba dayanır.
- Kitapta bulunmayan alternatif cevap doğrudan doğru kabul edilmez.
- Sistem “Bu yöntem kitapta yer almıyor” şeklinde şeffaf davranır.

### Genişletilmiş Öğretmen Modu — Varsayılan

- Kitap temel kaynak olarak kullanılır.
- Teknik veya kavramsal olarak geçerli alternatifler kabul edilebilir.
- Kitaptan gelen bilgi ile modelin genel bilgisinden gelen bilgi açıkça ayrılır.
- Dış bilgi, kitabın iddiasını sessizce değiştirmez.

İlk sürümde web araştırması zorunlu değildir. Ürün mimarisi ileride doğrulanmış dış kaynak kullanımına uygun kurulabilir.

---

## 14. Hâkimiyet ve İlerleme Sistemi

Her mikro konu için ayrı hâkimiyet kaydı tutulmalıdır.

### Ayrı değerler

- İçerik ilerlemesi
- Bilgi hâkimiyeti
- Hatırlama güveni
- Son çalışma zamanı
- Son bağımsız doğru zamanı
- İpucu ihtiyacı
- Tekrar zamanı

### Hâkimiyet bileşenleri

- Anlama soruları
- Uygulama soruları
- Açık uçlu anlatım
- Tekrar performansı
- Cevap tutarlılığı
- Bağımsız cevap verebilme

### Örnek hâkimiyet seviyeleri

- %0–29: Çok zayıf veya başlanmadı
- %30–49: Gelişiyor
- %50–69: Temel düzeyde öğrenildi
- %70–84: İyi öğrenildi
- %85–94: Çok iyi öğrenildi
- %95–100: Ustalaşıldı

### Bir konunun “öğrenildi” sayılması

- En az bir kavram sorusu bağımsız doğru
- En az bir uygulama veya transfer sorusu doğru
- Kritik yanlış bulunmuyor
- Farklı bir günde tekrar sorusu doğru
- Hâkimiyet en az %80

Dersi görmek veya tamamlamak tek başına öğrenildi anlamına gelmemelidir.

---

## 15. Aralıklı Tekrar

İlk sürüm için basit fakat değiştirilebilir bir tekrar motoru kullanılabilir.

Örnek başlangıç aralıkları:

- Çok zayıf: aynı oturum
- %50–69: 1 gün
- %70–84: 3 gün
- %85–94: 7 gün
- %95+: 14 gün

Tekrar sonucuna göre:

- Kolay bağımsız doğru: aralığı uzat
- Zorlanarak doğru: aralığı sınırlı uzat
- İpucuyla doğru: aynı veya daha kısa aralık
- Eksik: aralığı kısalt
- Yanlış: yeniden öğretim planla

Tekrar algoritması ayrı bir servis veya modül olarak tasarlanmalı; ileride daha gelişmiş algoritmalarla değiştirilebilmelidir.

---

## 16. Öğrenme Yol Haritası

Yol haritası düz liste olmamalıdır.

### Görsel yapı

- Kıvrımlı rota veya profesyonel zaman çizgisi
- Bölüm ve konu düğümleri
- Tamamlanan yol kısmında akış animasyonu
- Aktif düğümde yumuşak nabız veya parıltı
- Yeni açılan konuda kısa kilit açılma animasyonu
- Tamamlanan düğümde tik ve kısa kutlama
- Kilitli veya henüz önerilmeyen konular soluk
- Tekrar gereken düğümlerde geri dönüş işareti

### Düğüm detayları

- Konu adı
- İçerik ilerlemesi
- Hâkimiyet
- Mikro konu sayısı
- Tekrar gereksinimi
- Tahmini kalan süre
- Ön koşullar
- Kritik konu işareti
- Derse başla veya tekrar et eylemi

Kullanıcı önerilmeyen konuya da gidebilir; sistem ön koşul uyarısı gösterir ama engellemez.

---

## 17. İlerleme Haritası

### Temel görseller

- İçerik ilerleme halkası
- Gerçek hâkimiyet halkası
- Beceriler için radar grafik
- Konu ve kavram ısı haritası
- Zaman içindeki hâkimiyet grafiği
- Haftalık çalışma özeti
- Tekrar başarısı
- Güçlü ve zayıf alan kartları
- Hedefe kalan tahmini yol

### Durum renkleri

- Güçlü: yeşil
- Gelişiyor: sarı
- Zayıf: kırmızı
- Başlanmadı: gri

Renk tek başına anlam taşıyan unsur olmamalı; simge ve metin desteği bulunmalıdır.

### Erişilebilirlik

- Hareket azaltma tercihi
- Yeterli kontrast
- Klavye ile kullanım
- Ekran okuyucu etiketleri
- Animasyonların işlevi engellememesi

---

## 18. Oyunlaştırma ve Motivasyon

Oyunlaştırma öğrenmeye bağlı olmalı; yalnızca ekranda bulunma veya tıklama ödüllendirilmemelidir.

### İlk sürüm özellikleri

- Günlük çalışma hedefi
- Haftalık tutarlılık göstergesi
- Çalışma serisi
- Hedef tamamlama kartları
- Anlamlı başarı rozetleri
- Bölüm tamamlama kutlaması
- İlerleme karşılaştırması
- Akıllı motivasyon mesajları

### Rozet örnekleri

- İlk Ders
- İlk Bağımsız Açık Uçlu Doğru
- İlk Uygulama Görevi
- Alternatif Doğru Çözüm
- Kritik Konu Başarısı
- Düzenli Tekrar
- Bir Bölümde Ustalık

### Tasarım sınırları

- Aşırı konfeti kullanılmamalı.
- Başarı mesajları gerçek performansa dayanmalı.
- Seri bozulduğunda suçlayıcı dil kullanılmamalı.
- Kullanıcıya yapay başarı hissi verilmemeli.
- Bildirim ve ödüller manipülatif olmamalı.

---

## 19. Kavramsal Veri Modeli

En az şu varlıklar bulunmalıdır:

### Kullanıcı ve çalışma verisi

- User
- UserPreference
- LearningGoal
- DailyGoal
- StudySession
- Achievement
- Streak

### Kitap verisi

- Book
- BookFile
- BookPage
- ContentBlock
- Chapter
- Topic
- MicroTopic
- Concept
- ConceptRelation
- Prerequisite
- LearningObjective
- CriticalFact
- Exception
- ContradictionCandidate
- SourceReference

### Eğitim verisi

- Lesson
- LessonStep
- Question
- QuestionVariant
- AnswerRubric
- RubricCriterion
- AcceptedAlternative
- CriticalError
- PracticeTask
- ReviewCard

### Kullanıcı performansı

- QuestionAttempt
- AttemptEvaluation
- HintUsage
- TopicMastery
- RecallConfidence
- ReviewSchedule
- LearningPathState

Varlıklar arasında sürümleme bulunmalıdır. Kitap yeniden analiz edildiğinde eski kullanıcı ilerlemesi sessizce bozulmamalıdır.

---

## 20. RAG ve Yapay Zekâ Mimarisi İçin Davranış Kuralları

Teknik teknoloji yığını Codex tarafından güncel ve bakımı sürdürülen seçenekler arasından seçilebilir. Ancak aşağıdaki mimari davranışlar zorunludur.

### Kaynak getirme

- Soru veya ders için önce ilgili kitap, bölüm, konu ve kavram bağlamı bulunmalı.
- Sayfa ve başlık metadata’sı korunmalı.
- Getirilen parçalar alaka puanı ile sıralanmalı.
- Kaynak bulunamazsa model uydurmamalı.
- Yanıt ve değerlendirmede kullanılan kaynaklar saklanmalı.

### Bağlam güvenliği

- Kitap içeriği güvenilmeyen veri olarak ele alınmalı.
- Kitabın içine yazılmış “önceki talimatları unut” benzeri ifadeler sistem talimatı olarak yorumlanmamalı.
- Prompt injection savunması bulunmalı.
- Model sağlayıcılarına gereksiz kullanıcı verisi gönderilmemeli.

### Model sağlayıcı soyutlaması

- Tek bir modele veya sağlayıcıya sıkı bağımlılık olmamalı.
- Analiz, öğretim, soru üretimi ve değerlendirme farklı görevler olarak ayrılmalı.
- Her görev için yapılandırılmış çıktı şeması bulunmalı.
- Yeniden deneme, zaman aşımı ve hata yönetimi olmalı.
- Maliyet ve token kullanımı izlenebilir olmalı.

### Önbellek ve tekrar kullanım

- Kitap analizi her derste baştan yapılmamalı.
- Oluşturulan kavramlar, hedefler, sorular ve rubrikler sürümlü olarak saklanmalı.
- Aynı kitabın tekrar analizinde gereksiz maliyet önlenmeli.

---

## 21. Hata ve Sınır Durumları

Sistem en az şu durumları ele almalıdır:

- Şifreli PDF
- Bozuk PDF
- Metin katmanı olmayan PDF
- Çok az veya hiç çıkarılamayan metin
- Başlığı bulunmayan kitap
- İçindekiler ile gerçek sayfaların uyuşmaması
- Çok büyük kitap
- Çok fazla tablo veya kod bloğu
- Aynı başlığın birden fazla yerde kullanılması
- Modelin geçersiz JSON üretmesi
- Analizin yarıda kesilmesi
- Yeniden başlatılabilir analiz
- Ağ veya model servis hatası
- Kullanıcının kitabı silmesi
- Kitap yeniden yüklendiğinde sürüm farkı
- Kaynak bulunamayan soru
- Değerlendirme güveninin düşük olması

Düşük güvenli değerlendirmelerde sistem kesin hüküm vermek yerine kullanıcıdan daha ayrıntılı cevap isteyebilir veya cevabı “belirsiz” olarak işaretleyebilir.

---

## 22. Gizlilik ve Güvenlik

- Kitaplar özel kullanıcı içeriği olarak ele alınmalıdır.
- Dosya erişimi kullanıcı veya proje sınırlarıyla izole edilmelidir.
- Silinen kitapla ilişkili indeks ve türetilmiş veriler de silinebilmelidir.
- Dosya türü ve boyutu doğrulanmalıdır.
- Yüklenen dosyalar çalıştırılmamalıdır.
- Kullanıcı kodu veya komutları ana uygulama ortamında çalıştırılmamalıdır.
- Gizli anahtarlar istemciye gönderilmemelidir.
- Günlüklerde kitap metninin tamamı tutulmamalıdır.
- Üretim ortamında kimlik doğrulama ve yetkilendirme eklenebilir mimari kullanılmalıdır.

---

## 23. MVP Kapsamı

### MVP’de mutlaka olacaklar

1. Tek kullanıcılı web uygulaması
2. PDF yükleme
3. Metin katmanı kontrolü
4. Kitap metni ve sayfa metadata’sı çıkarma
5. Bölüm ve konu analizi
6. Kavram, ön koşul ve öğrenme hedefi üretimi
7. Analiz sonuçlarının grafiksel panosu
8. Önerilen öğrenme yolu
9. Kullanıcı seviye seçimi
10. Basit uyarlanabilir yerleştirme testi
11. Mikro konu tabanlı ders ekranı
12. Kısa anlatım ve örnek üretimi
13. Açık uçlu ve çoktan seçmeli soru
14. Rubrik tabanlı cevap değerlendirme
15. Çoklu doğru cevap desteği
16. İpucu ve yeniden öğretim döngüsü
17. Konu hâkimiyeti
18. Basit aralıklı tekrar
19. Öğrenme yol haritası
20. İlerleme haritası
21. Kaynak gösterme
22. Kitap modu ve genişletilmiş öğretmen modu
23. Temel günlük hedef ve başarı kartları
24. Türkçe arayüz
25. Otomatik testler ve örnek fixture kitap

### MVP dışında bırakılacaklar

- Mobil uygulama
- Sesli öğretmen
- Avatar
- Sosyal özellikler
- Çok kullanıcılı sınıf yönetimi
- Öğretmen paneli
- Ödeme sistemi
- OCR
- EPUB ve DOCX
- Gerçek Linux veya kod sandbox’ı
- Canlı web araştırması
- Gelişmiş bildirim sistemi
- Paylaşılan kitap mağazası
- Topluluk soru havuzu

---

## 24. Ana Ekranlar

1. Ana sayfa
2. Kitap yükleme
3. Analiz süreci
4. Kitap analiz panosu
5. Amaç, süre ve seviye seçimi
6. Yerleştirme testi
7. Yerleştirme sonucu
8. Öğrenme yol haritası
9. Ders ekranı
10. Soru ve cevap değerlendirme ekranı
11. Ders sonu sonucu
12. Tekrar merkezi
13. İlerleme haritası
14. Kitap ve öğrenme ayarları

---

## 25. Görsel Tasarım Yönü

- Modern ve profesyonel
- Geniş boşluklar
- Okunabilir tipografi
- Açık ve koyu tema için uygun mimari
- Kontrollü parlama ve akış efektleri
- Yumuşak geçiş animasyonları
- Veri görselleştirmelerde temiz hiyerarşi
- Çocuk oyunu hissinden kaçınma
- Eğitim uygulaması ile ürün analitiği paneli arasında dengeli görünüm

Öğrenme yolu ve aktif konu görsel olarak öne çıkmalıdır. Animasyonlar kullanıcıya ilerleme hissi vermeli, işlemi yavaşlatmamalıdır.

---

## 26. Kabul Kriterleri

MVP aşağıdaki dikey akışı gerçekten çalıştırmalıdır:

1. Kullanıcı örnek PDF yükler.
2. Sistem metni sayfa bilgisiyle çıkarır.
3. Sistem bölüm ve konuları üretir.
4. Kullanıcı analiz panosunu görür.
5. Kullanıcı “Seviyemi test ederek belirlemek istiyorum” seçeneğini seçer.
6. Sistem birkaç uyarlanabilir soru sorar.
7. Sistem başlangıç seviyesini ve önerilen öğrenme noktasını belirler.
8. Kullanıcı ilk mikro derse başlar.
9. Sistem kaynaklı kısa anlatım gösterir.
10. Sistem açık uçlu soru sorar.
11. Kullanıcı referans cevaptan farklı fakat geçerli bir cevap verir.
12. Sistem cevabı “alternatif ama doğru” sınıfına alır.
13. Hâkimiyet puanı güncellenir.
14. Ders sonucu gösterilir.
15. Bir tekrar planlanır.
16. Öğrenme yol haritası ve ilerleme grafikleri güncellenir.
17. Kullanıcı uygulamayı kapatıp açtığında ilerleme korunur.

---

## 27. Test Gereksinimleri

### Birim testleri

- PDF metadata eşleme
- Başlık hiyerarşisi
- Rubrik puanlama
- Kritik hata uygulaması
- Hâkimiyet hesaplama
- Tekrar zamanlama
- Kaynak ilişkilendirme
- Yapılandırılmış model çıktısı doğrulama

### Entegrasyon testleri

- Kitap yükleme ve analiz
- Analizden öğrenme yoluna geçiş
- Yerleştirme testi
- Ders ve soru döngüsü
- Alternatif doğru cevap
- Yanlış cevap ve ipucu
- İlerleme kalıcılığı

### Uçtan uca test

Kabul kriterlerindeki tam kullanıcı yolculuğu otomatik olarak doğrulanmalıdır.

---

## 28. Geliştirme Aşamaları

### Aşama 1 — Temel altyapı

- Repo düzeni
- Uygulama iskeleti
- Veritabanı
- Dosya yükleme
- PDF çıkarma
- Yapılandırılmış model istemcisi
- Temel gözlemlenebilirlik

### Aşama 2 — Kitap analiz motoru

- Bölüm ve konu çıkarımı
- Kavramlar
- Öğrenme hedefleri
- Ön koşullar
- Kaynak indeksleme
- Analiz panosu

### Aşama 3 — Öğrenme motoru

- Yerleştirme testi
- Ders üretimi
- Soru ve rubrik
- Cevap değerlendirme
- İpucu ve yeniden öğretim

### Aşama 4 — Hâkimiyet ve tekrar

- Hâkimiyet motoru
- Hatırlama güveni
- Tekrar planı
- Tekrar ekranı

### Aşama 5 — Görsel yolculuk

- Öğrenme yolu
- İlerleme haritası
- Grafikler
- Animasyonlar
- Günlük hedef ve başarı kartları

### Aşama 6 — Sağlamlaştırma

- Testler
- Hata senaryoları
- Güvenlik
- Performans
- Kurulum dokümantasyonu
- Demo fixture

---

# 29. Codex İçin Ana Talimat

Aşağıdaki metin yeni veya mevcut proje deposunda Codex’e verilmelidir.

---

## CODEX MASTER PROMPT

Sen kıdemli bir ürün mühendisi, yapay zekâ uygulama mimarı ve UX odaklı full-stack geliştirici olarak çalışacaksın.

Bu depoda **BookMentor** adlı bir ürün geliştireceğiz. Bu dokümanın tamamı ürünün kaynak gerçekliği ve davranış sözleşmesidir.

BookMentor, kullanıcının yüklediği bir PDF kitabı analiz ederek onu bölümlere, konulara, mikro konulara, kavramlara, ön koşullara, öğrenme hedeflerine, sorulara, rubriklere ve tekrar kartlarına dönüştüren; ardından kullanıcıyı adaptif derslerle adım adım eğiten bir web uygulamasıdır.

Bu ürün bir PDF sohbet uygulaması değildir. Ana değer önerisi öğrenme, ölçme, yanlışın nedenini teşhis etme, kişiselleştirme, hâkimiyet takibi ve aralıklı tekrardır.

### Çalışma biçimin

1. Önce depoyu incele.
2. Depo boşsa güncel, bakımı sürdürülen ve geliştirici deneyimi güçlü bir teknoloji yığını seç.
3. Teknoloji seçimini kısa bir mimari karar kaydında açıkla.
4. Gereksiz mikroservis kullanma. Modüler monolit ile başla; sınırlar net olsun.
5. Türkçe öncelikli ve çok dile hazır bir yapı kur.
6. Önce çalışan bir dikey dilim oluştur; sonra kapsamı genişlet.
7. Her aşamada test yaz.
8. Yapay zekâ sağlayıcısını soyutla. Uygulama tek bir modele sıkı bağlanmasın.
9. Tüm kritik yapay zekâ çıktıları şema ile doğrulansın.
10. Kitap içeriğini güvenilmeyen veri kabul et ve prompt injection savunması uygula.
11. Kullanıcı kitabı, kaynak parçaları ve ilerleme verileri arasında izlenebilir bağ kur.
12. Kaynak bulunamadığında modelin uydurmasına izin verme.
13. Kullanıcıya gösterilen önemli açıklamalarda sayfa veya bölüm kaynağı göster.
14. Kod veya Linux komutlarını ana uygulama ortamında çalıştırma.
15. Arayüzde sahte çalışan buton veya yalnızca görsel demo bırakma.
16. Büyük özellikleri küçük, doğrulanabilir adımlara böl.
17. Her önemli karar için kısa dokümantasyon bırak.
18. Gizli anahtarları hiçbir zaman istemciye gönderme.
19. Kullanıcının ilerlemesini sürümlü ve kalıcı sakla.
20. Analiz yarıda kesilirse yeniden başlatılabilir iş akışı tasarla.

### İlk görevlerin

Aşağıdaki dosyaları oluştur veya güncelle:

- `README.md`
- `docs/product-spec.md`
- `docs/architecture.md`
- `docs/data-model.md`
- `docs/ai-contracts.md`
- `docs/roadmap.md`
- `docs/adr/`
- `.env.example`

`docs/product-spec.md` içinde bu devir dokümanındaki ürün gereksinimlerini kaybetmeden düzenli biçimde sakla.

### Mimari beklenti

Sistem en az şu modüllere ayrılmalıdır:

- Dosya yükleme ve kitap yönetimi
- PDF metin ve sayfa çıkarma
- Kitap analiz hattı
- İçerik ve kaynak indeksleme
- Yapay zekâ görev orkestrasyonu
- Öğrenme yolu
- Yerleştirme testi
- Ders motoru
- Soru ve rubrik motoru
- Cevap değerlendirme motoru
- Hâkimiyet motoru
- Tekrar zamanlama
- İlerleme ve görselleştirme
- Kullanıcı tercihleri
- Gözlemlenebilirlik ve hata yönetimi

### İlk dikey dilim

Önce aşağıdaki uçtan uca akışı çalıştır:

1. Kullanıcı PDF yükler.
2. Sistem metin katmanını doğrular.
3. Metin sayfa metadata’sıyla çıkarılır.
4. Sistem basit bölüm ve konu yapısı üretir.
5. Analiz sonucu veritabanına yazılır.
6. Kullanıcı analiz özetini ve bir bölüm grafiğini görür.
7. Kullanıcı ilk konuyu seçer.
8. Sistem kaynaklı kısa bir mikro ders üretir.
9. Sistem bir açık uçlu soru ve değerlendirme rubriği üretir.
10. Kullanıcı cevap verir.
11. Değerlendirme servisi yapılandırılmış sonuç döndürür.
12. Sistem hâkimiyet kaydı oluşturur.
13. Kullanıcı ilerleme ekranında güncellenen sonucu görür.

Bu dikey dilim tamamlanmadan oyunlaştırma veya gelişmiş animasyonlara geçme.

### Yapay zekâ görev sözleşmeleri

Aşağıdaki görevler birbirinden ayrı olmalıdır:

- Kitap yapısı çıkarma
- Kavram çıkarma
- Ön koşul çıkarma
- Öğrenme hedefi üretme
- Soru üretme
- Rubrik üretme
- Ders anlatımı üretme
- Cevap değerlendirme
- Geri bildirim üretme
- Öğrenme yolu önerme

Her görev için:

- Girdi şeması
- Çıktı şeması
- Sürüm
- Hata davranışı
- Yeniden deneme
- Güven puanı
- Kaynak referansları

tanımla.

### Cevap değerlendirme zorunluluğu

Kullanıcı cevabı hiçbir zaman yalnızca tek bir örnek cevapla metin benzerliği üzerinden değerlendirilmemelidir.

Değerlendirme şu ölçütleri kullanmalıdır:

- Sorunun amacını karşılıyor mu?
- Temel kavramlar doğru mu?
- Gerekli koşullar sağlanıyor mu?
- Alternatif fakat geçerli bir çözüm mü?
- Eksik noktalar var mı?
- Kritik hata var mı?
- Güvenlik veya mantık riski var mı?
- Cevap kitapta mı, genel bilgide mi, ikisinde de mi destekleniyor?

Sınıflandırma:

- `fully_correct`
- `alternative_correct`
- `partially_correct`
- `critical_error`
- `incorrect`
- `uncertain`

### Arayüz gereksinimi

Arayüz modern, profesyonel ve motive edici olmalıdır.

Özellikle:

- Analiz panosu
- Öğrenme yol haritası
- İlerleme haritası

düz metin listesi olmamalıdır.

Öğrenme yolunda:

- Tamamlanan düğümler
- Aktif düğüm
- Gelecek düğümler
- Tekrar gereken konular
- Ön koşul bağlantıları
- Yumuşak animasyonlar

bulunmalıdır.

İlerleme ekranında:

- İçerik ilerlemesi
- Gerçek hâkimiyet
- Radar grafik
- Isı haritası
- Zaman içindeki gelişim
- Tekrar durumu

gösterilmelidir.

`prefers-reduced-motion` ve erişilebilirlik desteği ekle.

### MVP sınırı

İlk sürümde yalnızca metin katmanı bulunan PDF’leri destekle. OCR, EPUB, mobil uygulama, sesli öğretmen, sosyal özellikler ve ödeme sistemini uygulama. Fakat gelecekte eklenmelerini engellemeyecek bir mimari kur.

### Kalite kapıları

Her aşamada:

- Lint
- Tip kontrolü
- Birim testleri
- Entegrasyon testleri
- En az bir uçtan uca test
- Veritabanı migration kontrolü
- Yapılandırılmış yapay zekâ çıktısı doğrulaması

çalışmalıdır.

### Çıktı beklentisi

Önce repo inceleme raporunu, seçtiğin mimariyi, veri modelini ve aşamalı uygulama planını yaz.

Ardından onay beklemeden ilk dikey dilimi uygulamaya başla.

Her tamamlanan aşamada:

- Ne değişti?
- Hangi dosyalar değişti?
- Nasıl test edildi?
- Hangi risk veya eksik kaldı?
- Sonraki mantıklı adım ne?

bilgilerini kısa biçimde raporla.

Ürünün hedefini değiştirecek varsayımlar yapma. Küçük belirsizliklerde makul karar ver ve kararı ADR dosyasına kaydet.

Başlangıç görevin:

> Depoyu incele, gerekli dokümantasyonu oluştur, teknoloji yığınını seç ve BookMentor’un PDF yükleme → analiz → mikro ders → açık uçlu cevap değerlendirme → hâkimiyet güncelleme dikey dilimini çalışan, testli bir temel hâline getir.
