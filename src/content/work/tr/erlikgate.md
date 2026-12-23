---
summary: Şüpheli isteği engellemek yerine, yapay zekânın ürettiği sahte bir sunucuya yönlendiren bir geçit.
role: Model eğitimi, karar motoru ve honeypot
team: Ekip projesi
period: Nisan – Mayıs 2026
status: Prototip
---

## Problem

Bir saldırganı engellediğinde yakalandığını anlar ve başka bir yol dener. Erlik, Türk mitolojisinde yeraltının hükümdarı. Fikir de oradan geliyor: kapıyı kapatmak yerine saldırganı kontrollü, sahte bir dünyaya almak.

Bunun için önce her isteğin niyetini, kullanıcıyı bekletmeden anlamak gerekiyor. Kendime koyduğum sınır, isteklerin %95'inde modelin 10 milisaniyenin altında cevap vermesiydi.

## Yaklaşım

Niyeti büyük bir dil modeline sormak yerine küçük bir sınıflandırıcı eğittim. İstekler üç sınıfa ayrılıyor: güvenli, iş dışı ve tehdit. Modelin yanında, açık saldırı ifadelerinde son sözü söyleyen bir kural motoru var. Tehdit sayılan istek, yerelde çalışan bir dil modelinin canlandırdığı sahte bir Linux sunucusuna gidiyor. Kişisel veriler de maskeleniyor.

Hangi modeli kullanacağıma karar vermek için yedi modeli aynı veriyle eğitmeyi denedim:

| Model | Doğruluk | Küçültülünce p95 gecikme |
|---|---|---|
| **MiniLM-L12** | **%98,3** | **7,2 ms** |
| mBERT | %97,0 | 16,6 ms |
| DeBERTa-v3-small | %96,0 | 19,4 ms |
| ModernBERT-base | %93,3 | 26,1 ms |
| XLM-R base | %89,2 | 23,5 ms |
| TinyBERT-4L | %88,6 | 2,1 ms |

Doğruluk 702 örneklik test setinde, gecikme bir dizüstü işlemcisinde (i5-12500H, 32 token) ölçüldü. Yedinci model T5-small bu göreve uymadığı için eğitilemedi.

## Beklemediğim şey

En küçük modellerden biri hepsini geçti. DeBERTa ise %96 ile iyi başladı, ama hızlandırmak için 8 bite küçültünce kontrol örneklerinde %64–69'a düştü. Yalnızca eğitim sonucuna baksaydım bunu yayına alana kadar fark etmeyecektim.

## Eksikler

- Küçültülmüş modellerin doğruluğunu yalnızca 45 örnekle kontrol ettim. MiniLM orada hatasız çıktı ama bu kadar az örnekle "%100" demek doğru olmaz.
- 10 ms sınırı modelin kendisi için tutuyor. Web servisiyle birlikte toplam süre daha uzun.
- Sahte sunucunun saldırganı gerçekten daha uzun oyaladığını gösteren bir ölçümüm yok.
