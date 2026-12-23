---
summary: Yıkılmış bir apartmanda kaç kişi olabileceğini, kesin sayı uydurmadan söyleyen bir karar destek sistemi.
role: Entegrasyon ve ortak altyapı
team: 4 kişi
period: Aralık 2026, 12 saatlik hackathon
status: Prototip, simülasyon verisiyle çalışıyor
---

## Problem

Kış gecesi bir deprem oluyor ve arama ekibi yıkılmış bir apartmanın önüne geliyor. İlk soru şu: içeride kaç kişi olabilir? Nüfus kaydı o gece kimin evde olduğunu söylemez. O anki elektrik tüketimi de işe yaramaz, çünkü saat 03.00'te uyuyan dolu bir evle boş bir ev aynı görünür.

Bu bilgi aslında akıllı sayaçlarda ve apartman girişindeki kameralarda dolaylı olarak var. Ama "bu bina şu an boş" bilgisini normal bir günde açmak başlı başına bir güvenlik sorunu.

## Yaklaşım

- **İki kaynak:** Sayaç modeli gece tüketimine değil akşamın desenine bakıyor. Kamera yüzleri cihazda bulanıklaştırıp yalnızca giren ve çıkan sayısını gönderiyor.
- **Kesin sayı yok:** Sistem %80 güven aralığı veriyor. İki kaynak uyuşmazsa bunu gizlemiyor, "kontrol edin" diyor.
- **Kilit:** Tahminler normal günde kapalı. Yalnızca Kandilli'den gelen bir deprem kilidi açıyor, iki saat sonra kendiliğinden kapanıyor. Her okuma zincirli bir denetim kaydına düşüyor.
- **Verisi olmayan bina gri:** "Veri yok" ile "içeride kimse yok" aynı şey değil.

## Benim payım

Reponun iskeletini, modüllerin birbiriyle konuştuğu veri sözleşmelerini, testleri ve CI'ı kurdum. Dört kişi aynı anda çalışabilsin diye modüller birbirini çağırmıyor, yalnızca şeması sabit JSON dosyaları üzerinden haberleşiyor. Bir modül çökse bile demo açılıyor. Sayaç ile kameranın olasılıksal birleştirilmesini ve deprem simülasyonu akışını da ben yazdım.

## Sonuç

Uçtan uca akış tek bir dizüstünde çalışıyor. Doluluk modelini gerçek ev verisinde de sınadık (ETH Zürih'in ECO veri seti): AUC 0,89. Bu yalnızca 5 hane ve 149 kış gecesi demek, yani umut verici ama kanıt değil.

## Eksikler

- Sayaç ve apartman kamerası verisi simülasyon. Hiçbir kurumla bağlantısı yok.
- Akşamları az hareketli evlerde modelin başarısı belirgin düşüyor.
- Kameranın gerçek bir apartman girişindeki doğruluğu henüz ölçülmedi.

Yarışmada sonuncu olduk. Onun hikâyesi ayrı: [Sonuncu olduk](/blog/sonuncu-olduk-bir-hackathon-degerlendirmesinin-anatomisi/).
