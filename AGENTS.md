# BookMentor ajan başlangıç talimatı

Bu depoda değişiklik yapmadan önce sırasıyla şunları tamamen okuyun:

1. `bookmentor_codex_devir_dokumani.md`
2. `docs/handover.md`
3. `process.md`
4. `docs/roadmap.md`
5. Değişiklikle ilgili mimari/ADR dosyaları

Kök şartname ürünün normatif kaynağıdır. BookMentor bir PDF sohbet uygulaması
değildir. Kritik AI çıktıları şema doğrulamasından geçmeden ilerlemeye
işlenemez; kaynaksız içerik üretilmez; Node ve Electron SQLite native ikilileri
birbirinin üzerine yazılmaz.

Teslimden önce en az:

```powershell
npm run check
npm run test:e2e
npm run test:desktop
npm audit
```

çalıştırın.

## Zorunlu dokümantasyon teslimi

Her geliştirme, düzeltme veya yapılandırma işinin sonunda kodla birlikte ilgili
belgeler de güncellenmelidir. Dokümantasyon güncellenmeden iş tamamlanmış
sayılmaz:

- `process.md`: yapılan değişiklik, ilerleme etkisi, test sonucu, kalan risk ve
  sıradaki adım
- `docs/roadmap.md`: kilometre taşı veya iş durumu değiştiyse
- `docs/handover.md`: ürün davranışı, mimari, teknoloji, komut, veri konumu ya da
  operasyon bilgisi değiştiyse
- `docs/adr/`: yeni veya geri döndürülmesi maliyetli teknik karar alındıysa
- `README.md`: kurulum, çalıştırma veya temel kullanım değiştiyse

Yalnızca gerçekten çalıştırılmış test sonuçları yazılmalı; başarısız veya
çalıştırılmamış kontroller açıkça belirtilmelidir.

## Zorunlu dal çalışma modeli

- `main` her zaman dağıtıma hazır ve doğrudan özellik geliştirmesine kapalıdır.
- Her yeni özellik güncel ve temiz `main` üzerinden `feature/<kısa-ad>` dalında
  başlatılır. Hata düzeltmeleri gerektiğinde `fix/<kısa-ad>` kullanılır.
- TDD RED/GREEN checkpoint commit'leri çalışma dalında korunur.
- Tam kalite kapıları ve dokümantasyon tamamlanmadan dal `main` ile
  birleştirilmez. Birleştirme kullanıcı onayı ve pull request incelemesiyle
  yapılır.
- Paylaşılan özellik dalında geçmiş yeniden yazılmaz ve force push yapılmaz.

## Zorunlu GitHub teslimi

Resmî uzak depo:

`https://github.com/ozkanaltunboga/book-mentor`

Her çalışma sonunda, ilgili dokümantasyon da güncellendikten ve gerekli
doğrulamalar tamamlandıktan sonra değişiklikler anlamlı bir commit ile bu
depoya push edilmelidir. Mevcut çalışma dalı korunur; korumalı varsayılan dala
doğrudan yazılamıyorsa özellik dalı push edilip pull request açılır.

- İlgisiz kullanıcı değişiklikleri commit'e alınmaz.
- Başarısız testler gizlenmez; commit/push açıklamasında belirtilir.
- `--force` veya `--force-with-lease` kullanıcı açıkça istemedikçe kullanılmaz.
- Kimlik doğrulama ya da ağ engeli varsa çalışma tamamlandı diye raporlanmaz;
  yerel commit durumu ve engel açıkça yazılır.
