# BookMentor

BookMentor, metin katmanlı PDF kitapları kaynaklandırılmış ve ölçülebilir bir
öğrenme yolculuğuna dönüştüren Türkçe öncelikli Windows/Linux masaüstü
uygulamasıdır. Arayüz web teknolojileriyle geliştirilir ancak son kullanıcı
uygulamayı kendi penceresinde, tamamen yerel çalıştırır.

## Yerel kurulum

```bash
npm install
npm run db:generate
npm run db:migrate
npm run fixture:create
npm run dev
```

Ardından `http://localhost:3000` adresini açın. `fixtures/bookmentor-ornek.pdf`
dosyası uçtan uca akışı denemek için üretilebilir. Varsayılan yerel yapay zekâ
sağlayıcısı ağ ve API anahtarı olmadan deterministik çalışır.

## Masaüstü uygulaması

Geliştirme sırasında uygulamayı kendi masaüstü penceresinde açmak için:

```bash
npm run desktop:dev
```

Windows kurucusu veya Linux AppImage/DEB üretmek için ilgili işletim sisteminde:

```bash
npm run desktop:dist
```

Paketler `dist/` klasörüne yazılır. Masaüstü sürümünde SQLite veritabanı ve
yüklenen PDF'ler işletim sisteminin BookMentor kullanıcı verisi dizininde tutulur.
İmzalı Windows paketi için [kod imzalama notlarına](docs/code-signing.md) bakın.

## Kalite kapıları

```bash
npm run check
npm run test:coverage
npm run test:e2e
npm run test:desktop
npm audit
```

Ürün şartnamesi [docs/product-spec.md](docs/product-spec.md), mimari sınırlar
[docs/architecture.md](docs/architecture.md), yapay zekâ sözleşmeleri ise
[docs/ai-contracts.md](docs/ai-contracts.md) içindedir.

Projeyi devralacak geliştirici veya yapay zekâ için başlangıç noktaları:

- [Devir ve proje el kitabı](docs/handover.md)
- [Güncel ilerleme kaydı](process.md)
- [Doğrulanmış yol haritası](docs/roadmap.md)
