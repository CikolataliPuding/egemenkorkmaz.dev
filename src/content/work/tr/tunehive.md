---
summary: Verisi kurum dışına çıkamayan yerler için, kendi bilgisayarında yapay zekâ asistanı eğitme platformu.
role: Tek geliştirici
team: Tek kişi
period: '2026'
status: Geliştiriliyor
---

## Problem

Bir fabrikanın bakım kayıtlarını ya da bir güvenlik ekibinin notlarını bilen bir asistan çok işe yarar. Ama bu veriler çoğu zaman kurumun dışına çıkamaz. Modeli kendi donanımında eğitmek mümkün, fakat araçlar dağınık: eğitim bir yerde, değerlendirme başka yerde, hangi sürümün neden seçildiği hiçbir yerde.

## Yaklaşım

Tunehive döngünün tamamını tek yerde topluyor: veri, eğitim, değerlendirme, sürümleme ve dışa aktarma.

- **Önce hesap:** Eğitim başlamadan önce ekran kartı belleğinin yetip yetmeyeceğini tahmin ediyor.
- **Soru soru değerlendirme:** Eski ve yeni model aynı sorulara yan yana cevap veriyor. Rapor neyin düzeldiğini ve neyin bozulduğunu tek tek gösteriyor.
- **İz kalıyor:** Her adım bir kayda düşüyor. Kayıtlara veri satırı, soru ya da cevap girmiyor, yalnızca üst bilgi giriyor.

Masaüstü uygulaması, komut satırı ve küçük bir ekip sunucusu var.

## Beklemediğim şey

4 GB'lık bir dizüstü ekran kartında, 120 yapay bakım konuşmasıyla iki sürüm eğittim. Daha uzun eğitilen ikinci sürüm ortalama metin benzerliğinde daha iyiydi. Ama kesin cevap isteyen sorularda ilk sürümün %50'sinden %25'e, yani hiç eğitilmemiş modelin seviyesine geri düştü. Alan bilgisini öğrenirken talimat takip etmeyi biraz unutmuştu.

Tek bir ortalamaya baksaydım ikinci sürümü seçecektim. Soru soru rapor bu yüzden var.

## Eksikler

- Bu deneme 8 değerlendirme sorusuyla yapıldı, yani bir ölçümden çok bir uyarı.
- Bellek tahmini tek bir modele ve tek bir ekran kartına göre ayarlandı.
- Eğitim duraklatılamıyor, yalnızca iptal edilebiliyor.
