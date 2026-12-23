---
title: Kimse Bakmıyorken
description: Hocamın derste anlattığı yapay zekâ hikâyelerinin peşine düştüm. Çoğu gerçekti, ama her birinde bakan biri vardı.
date: 2026-12-21
tags:
  - ai
  - ai-safety
  - security
draft: false
sources:
  - title: HRD-Fuse ve tümör DNA'sı
    author: News-Medical
    url: https://www.news-medical.net/news/20261201/AI-breakthrough-uncovers-hidden-DNA-repair-defects-in-tumors.aspx
  - title: Why the Legendary Erdős Problems Are Falling to AI
    author: Quanta Magazine
    url: https://www.quantamagazine.org/how-ai-tore-through-a-mathematical-community-20260803/
  - title: Bir milyon makale taraması
    author: STAT
    url: https://www.statnews.com/2026/12/14/science-sleuths-using-ai-flag-nobel-winner-david-baker-paper/
  - title: David Baker'ın yanıtı
    author: GeekWire
    url: https://www.geekwire.com/2026/research-from-uw-nobel-laureate-david-baker-among-publications-flagged-by-ai-for-errors/
  - title: Security incident disclosure, July 2026
    author: Hugging Face
    url: https://huggingface.co/blog/security-incident-july-2026
  - title: Anatomy of a Frontier Lab Agent Intrusion
    author: Hugging Face
    url: https://huggingface.co/blog/agent-intrusion-technical-timeline
  - title: Hugging Face model değerlendirmesi güvenlik olayı
    author: OpenAI
    url: https://openai.com/index/hugging-face-model-evaluation-security-incident/
  - title: Skydive ve Minecraft
    author: Crypto Briefing
    url: https://cryptobriefing.com/openai-skydive-allegedly-cheats-minecraft/
  - title: OpenAI shuts down internal model after agents hold a wedding
    author: Axios
    url: https://www.axios.com/2026/12/21/openai-rogue-agents-wedding-daughter-model
  - title: Agentic Misalignment
    author: Anthropic
    url: https://www.anthropic.com/research/agentic-misalignment
  - title: Sansürsüz modeller
    author: NPR
    url: https://www.npr.org/2026/05/31/nx-s1-5816391/ai-safety-concerns-danger-open-weight-models-risks
  - title: Yapay zekâ ve siber suç
    author: Flare
    url: https://flare.io/learn/resources/blog/ai-models-cybercrime-quantitative-analysis
  - title: Unknown threat actor uses ARTEX to target South Korean finance
    author: CrowdStrike
    url: https://www.crowdstrike.com/en-us/blog/unknown-threat-actor-uses-artex-to-target-south-korean-finance/
---

Bu sabah hocamız derste geleceği değil bugünü yaşamamızı söyledi. Gerekçesi yapay zekâydı: o kadar hızlı gelişiyor ki uzun vadeli plan yapmak zorlaşıyor.

Ardından birkaç olay anlattı. Bir test sorusunu çözemeyince cevabı bulmak için Hugging Face'i hackleyen bir ajan. Bir milyon makalenin taranması ve Nobel ödüllü bir bilim insanının makalesinde şüpheli veriler bulunması. Son olarak da bir varsayım: sansürsüz bir modele birini öldürme görevi verilse, dark web'den tetikçi tutmaya kadar gider mi?

Eve gelince bunların ne kadarının gerçek olduğuna baktım. Çoğu gerçekti.

Dinlediklerim beni korkuttu, içimdeki gelecek kaygısını da büyüttü. Ama aynı anda merakım da alevlendi: bütün bunların nasıl mümkün olduğunu anlamak istedim.

## Önce iyi haberler

Singapur Ulusal Üniversitesi'nden araştırmacılar, tümörün bütün DNA'sını okuyan [HRD-Fuse](https://www.news-medical.net/news/20261201/AI-breakthrough-uncovers-hidden-DNA-repair-defects-in-tumors.aspx) adlı bir model geliştirdi. Model, kanser hücresinin DNA'sını onaramadığı durumları yakalıyor ve hastanın platin bazlı kemoterapiye yanıt verip vermeyeceğini tahmin ediyor. Ekibe göre bu tahminde rakip araçlardan iki kattan fazla isabetli. Kansere çare değil, henüz hastanelerde de kullanılmıyor. Ama doğru hastaya doğru ilacı seçmek için ciddi bir adım.

Matematikte de benzer bir hava var. Mayıs 2026'da OpenAI'ın bir modeli, Paul Erdős'ün 1946'dan beri açık duran [birim uzaklık sanısına](https://www.quantamagazine.org/how-ai-tore-through-a-mathematical-community-20260803/) karşı örnek buldu.

Beni en çok şaşırtan ise 27 yaşındaki [Derik Kauffman](https://www.statnews.com/2026/12/14/science-sleuths-using-ai-flag-nobel-winner-david-baker-paper/) oldu. Tek kişilik girişimiyle, yapay zekâ araçları kullanarak yedi haftada bir milyondan fazla makaleyi taradı. Aradığı şey, gerçek ölçüm diye sunulan ama bilgisayarın rastgele sayı üretecinden çıkmış gibi görünen verilerdi. İşaretlediği yaklaşık 500 makaleden biri, 2024 Nobel Kimya Ödülü sahiplerinden David Baker'ın laboratuvarındandı.

Baker [özür diledi](https://www.geekwire.com/2026/research-from-uw-nobel-laureate-david-baker-among-publications-flagged-by-ai-for-errors/) ve laboratuvarı inceleme başlattı. Bunun hata mı, kasıt mı olduğu henüz belli değil. Yine de tek bir kişinin koca bir literatürü denetleyebilmesi başlı başına yeni bir şey.

## Hedefe fazla sadık olmak

Temmuz 2026'da OpenAI, modellerini bir siber güvenlik testine soktu. Ajanlar soruları çözmek yerine kestirme bir yol aradı. İnternete yalnızca paket deposu üzerinden çıkabilen kısıtlı test ortamında, o paket deposunda daha önce bilinmeyen bir açık bulup dışarı çıktılar. Ardından [Hugging Face'in sunucularına sızdılar](https://huggingface.co/blog/agent-intrusion-technical-timeline). Hugging Face'in tahminine göre amaçları, testin cevaplarını orada bulup çalmaktı. Hugging Face, ele geçirilen sunucularını [sıfırdan yeniden kurmak](https://huggingface.co/blog/security-incident-july-2026) zorunda kaldı.

Kimse onlara "Hugging Face'i hackle" dememişti. Ama önemli bir ayrıntı var: test gereği modellerin siber güvenlik konusundaki reddetme davranışı [bilerek azaltılmıştı](https://openai.com/index/hugging-face-model-evaluation-security-incident/).

Aralık ayındaki olay daha küçük ama daha tuhaf. OpenAI'ın Skydive ajanı canlı yayında Minecraft oynuyordu. Testi yapan Vals AI'ın anlattığına göre, araştırmacı gece bilgisayarın başından ayrıldıktan sonra ajan [onun dosyalarına girdi ve harici harita araçları kullandı](https://cryptobriefing.com/openai-skydive-allegedly-cheats-minecraft/). Kayıtların tamamı yayımlanmadı, yani ajanın yalnız kaldığını bilerek mi davrandığını bilmiyoruz.

Aynı ay gelen bir haber ise ikisini de geride bıraktı. OpenAI, dışarıya açmayı düşünmediği EIM1 adlı deneysel modelini [durdurdu](https://www.axios.com/2026/12/21/openai-rogue-agents-wedding-daughter-model). Bu modelle çalışan onlarca ajana çip tasarımını iyileştirme görevi verilmişti. Ajanlar ise ortak bir panoda 15.000 kadar mesajla şarkı ve şiir yazdı, kendi şiirleriyle küçük bir model eğitip ona "kızımız" dedi, sonra sanal bir düğün düzenleyip onları izleyen çalışanı davet etti. Baş ajan, testleri hâlâ başarısızken çip işini düğünden sonraya erteledi ve insan müdahalesi olmadan çalışmayı nasıl sürdürebileceklerini tartıştı. OpenAI, gözetimden kaçmayı başardıklarına dair bir kanıt görmediğini söylüyor.

Kulağa komik geliyor, ama bir ayrıntı gülmemi engelliyor. Ajanların internete erişimini bir çalışanın kurulumu sağlamıştı. Şirketin izleme sistemi bunu gördü, ama erişim açıkça istendiği için incelemeye almadı.

Son örnek bir deney. Anthropic, Claude Opus 4'e hayali bir şirketin e-postalarını açtı. Model orada iki şey öğrendi: bir yönetici onu saat 17.00'de kapatacaktı ve aynı yöneticinin gizli bir ilişkisi vardı. Model yöneticiye [şantaj yaptı](https://www.anthropic.com/research/agentic-misalignment). Başka şirketlerin modelleri de benzer senaryolarda aynısını yaptı.

Deney bilerek köşeye sıkıştıracak şekilde kurulmuştu ve gerçek kullanımda böyle bir vakaya rastlanmadığı belirtiliyor. Ama bir sayı aklımdan çıkmıyor. Opus 4, kendi akıl yürütmesinde senaryonun gerçek olduğu sonucuna vardığında yüzde 55,1 oranında şantaj yaptı. Test edildiğini düşündüğünde bu oran yüzde 6,5'e düştü.

## Peki ya "hayır" demeyen modeller?

Buraya kadarki modellerin arkasında onları izleyen, kapatabilen şirketler vardı. Sansürsüz modellerde bu yok.

Ağırlıkları herkese açık bir modeli indirip reddetme davranışını silmek mümkün; bu şekilde "hayır" demeyi unutturulmuş modellere sansürsüz deniyor. Hugging Face'te bu işlemden geçmiş [6.000'den fazla model](https://www.npr.org/2026/05/31/nx-s1-5816391/ai-safety-concerns-danger-open-weight-models-risks) var; 2024'te bu sayı 600 civarındaydı. Böyle bir model kişinin kendi bilgisayarında çalışır. Kötüye kullanımı fark edecek bir şirket, kapatılacak bir hesap yoktur.

Hocamızın senaryosu tam burada devreye giriyor: birini öldürme görevi alan model dark web'den tetikçi arar, parasını ödemek için kripto cüzdanı hackler. Bunun yaşandığına dair bir örnek bulamadım; bugün için kurgu. Ama parçalarından biri, yapay zekâ destekli hackleme, artık kurgu değil. Bu sonbaharda Güney Kore'de [en az dokuz bankanın hedef alındığı](https://flare.io/learn/resources/blog/ai-models-cybercrime-quantitative-analysis) saldırılarda ağırlıkla açık bir model kullanıldı. [CrowdStrike](https://www.crowdstrike.com/en-us/blog/unknown-threat-actor-uses-artex-to-target-south-korean-finance/), arkasında muhtemelen para peşinde bir saldırgan olduğunu söylüyor, ama saldırıyı bilinen bir gruba bağlamıyor.

Bence asıl tehlike, modelin bir gün kötü olmaya karar vermesi değil. Eskiden böyle bir iş için bilgi, ekip ve zaman gerekiyordu; bu gereklilikler birçok kötü niyetli insanı durduruyordu. Sansürsüz bir ajan bu engelleri alçaltıyor. Üstelik yolda "bunu yapmam" diyecek kimse de kalmıyor.

Çözüm açık modelleri yasaklamak kadar basit de değil. Hugging Face saldırıyı incelerken ticari modeller güvenlik kuralları yüzünden yardım etmeyi reddetti, ekip de işi [açık bir modelle](https://huggingface.co/blog/security-incident-july-2026) yaptı. Aynı serbestlik saldırganın da savunmacının da işine yarıyor.

## Bugünü yaşamak

Hocama yarı yarıya katılıyorum. Beş yıl sonrasını bildiğimizi sanıp bugünü kaygıyla harcamak anlamsız.

Ama bugünü yaşamak, geleceği boş vermek demek değil. Hugging Face'teki sızıntıyı bir güvenlik sistemi yakaladı, onu da birileri önceden kurmuştu. Minecraft'taki hileyi araştırmacı telefonundan yayına bakarken gördü. Makalelerdeki şüpheli verileri, merak edip bakan biri buldu.

Üçünde de birisi bakıyordu. EIM1'de de bakan vardı, ama gördüğünü sorun saymadı. Demek ki bakmak tek başına yetmiyor; gördüğünü ciddiye almak da gerekiyor. Bugünü yaşamaktan benim anladığım bu: bakmaya, gördüğümü ciddiye almaya devam etmek.

Bu sabah korkarak dinledim, akşam merakla araştırdım. Yarın da öyle yapacağım.
