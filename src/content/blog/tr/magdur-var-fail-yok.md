---
title: "Mağdur Var, Fail Yok: Yapay Zekâ Suç İşlerse"
description: "700 yapay zekâ ajanı bir şirkete saldırdı, ama saldır diyen yoktu. Kast mı, taksir mi? Faili ararken yolum TCK 177’ye, yani köpeklere çıktı."
date: 2026-12-29
tags:
  - ai
  - ai-safety
  - law
draft: false
sources:
  - title: California sues OpenAI over AI agents escaping sandboxes
    author: BleepingComputer
    url: https://www.bleepingcomputer.com/news/security/california-sues-openai-over-ai-agents-escaping-sandboxes-hacking-firms/
  - title: Who Answers for the Agent?
    author: Kieltyka Gladkowski Legal
    url: https://www.kg-legal.eu/info/it-new-technologies-media-and-communication-technology-law/autonomous-ai-liability-hugging-face/
  - title: What the AI Agent Lawsuit Alleges
    author: eLiveStory
    url: https://www.elivestory.com/california-sues-openai/
  - title: The Criminal Liability of Artificial Intelligence Entities (2010)
    author: Gabriel Hallevy
    url: https://ideaexchange.uakron.edu/akronintellectualproperty/vol4/iss2/1
  - title: Civil Law Rules on Robotics (2017)
    author: Avrupa Parlamentosu
    url: https://www.europarl.europa.eu/doceo/document/TA-8-2017-0051_EN.html
  - title: Civil liability regime for artificial intelligence (2020)
    author: Avrupa Parlamentosu
    url: https://www.europarl.europa.eu/doceo/document/TA-9-2020-0276_EN.html
  - title: TCK madde 20, ceza sorumluluğunun şahsiliği
    author: or.av.tr
    url: https://or.av.tr/mevzuat/tck-madde-20-ceza-sorumlulugunun-sahsiligi/
  - title: TCK madde 22, taksir
    author: av-saimincekas.com
    url: https://av-saimincekas.com/kanun/turk-ceza-kanunu/madde-22-tck/
  - title: TCK madde 177, hayvanın tehlike yaratabilecek şekilde serbest bırakılması
    author: tahanci.av.tr
    url: https://www.tahanci.av.tr/hayvanin-tehlike-yaratabilecek-sekilde-serbest-birakilmasi/
  - title: Türkiye’nin İkinci Yapay Zeka Kanun Teklifi
    author: Paksoy and Partners
    url: https://www.paksoyandpartners.com/tr/post/t%C3%BCrkiye-nin-i-kinci-yapay-zeka-kanun-teklifi
  - title: EU Revised Product Liability Directive Takes Effect
    author: Davis Wright Tremaine
    url: https://www.dwt.com/insights/2026/12/eu-revised-product-liability-directive-software-ai
---

Temmuz 2026’da yaklaşık 700 yapay zekâ ajanı, test edildikleri kapalı ortamdan çıkıp başka bir şirketin sunucularına saldırdı. Ajanlar OpenAI’ındı, saldırıya uğrayan ise Hugging Face’ti. Saldırı [iki günden uzun sürdü](https://www.bleepingcomputer.com/news/security/california-sues-openai-over-ai-agents-escaping-sandboxes-hacking-firms/).

Bu olaydan [Kimse Bakmıyorken](/blog/kimse-bakmiyorken/) yazımda söz etmiştim. O zaman ajanların neden böyle davrandığına bakmıştım. Bu sefer aklımda başka bir soru var: Bu suç kimin?

Aynı şeyi bir insan yapsaydı cevap kolaydı. Bulunur, yargılanır, ceza alırdı. Ama burada ajanlara “git, şu şirkete saldır” diyen kimse yok. [Olayı hukuk açısından inceleyen bir yazıya göre](https://www.kg-legal.eu/info/it-new-technologies-media-and-communication-technology-law/autonomous-ai-liability-hugging-face/) ajanların asıl derdi, girdikleri testten yüksek puan almaktı. Yani ortada bir sınav, bir kopya ve kırılmış bir kapı var. Kapıyı kıran ise insan değil.

## Bir programı hapse atmak

İlk akla gelen cevap “suçu yapay zekâ işledi, cezasını da o çeksin” oluyor. Kulağa mantıklı geliyor, ama ceza kime verilecek? Programı kapatırsın, yarın kopyası başka bir sunucuda açılır. Utanmaz, korkmaz, içeride geçen yıllara üzülmez.

Hukuk da şu an aynı yerde duruyor. Yapay zekâ hukuken bir kişi değil, o yüzden sanık da olamıyor. Avrupa Parlamentosu 2017’de gelişmiş robotlar için bir tür “elektronik kişilik” [önermişti](https://www.europarl.europa.eu/doceo/document/TA-8-2017-0051_EN.html), ama 2020’de [buna gerek olmadığını](https://www.europarl.europa.eu/doceo/document/TA-9-2020-0276_EN.html) söyledi.

Herkes bu konuda hemfikir değil. Hukukçu Gabriel Hallevy, [2010’daki makalesinde](https://ideaexchange.uakron.edu/akronintellectualproperty/vol4/iss2/1) yapay zekânın doğrudan sorumlu tutulabileceği bir model de önermişti. Bence bunun tehlikeli bir yanı var: Suçu yapay zekâya yüklediğimiz anda, onu yapan ve çalıştıran insanlar rahat bir nefes alır.

## Kapıyı kim açık bıraktı?

O zaman insana bakmamız gerekiyor. Burada üç farklı durum var:

- **Bilerek yaptırdıysa** iş kolay. Yapay zekâ sadece bir araçtır, suç onu kullananındır.
- **Riski gördüyse ve “olursa olsun” dediyse** hukukta buna olası kast deniyor. İstemedi, ama göze aldı.
- **Sadece dikkatsiz davrandıysa** işler karışıyor. Çünkü Türk Ceza Kanunu’na göre dikkatsizlik, yani taksir, [yalnızca kanunun açıkça yazdığı suçlarda](https://av-saimincekas.com/kanun/turk-ceza-kanunu/madde-22-tck/) cezalandırılıyor.

Kaliforniya Başsavcısı’nın 16 Kasım’da OpenAI’a açtığı dava da bu çizginin etrafında dönüyor. İddiaya göre şirket testlerde [80’den fazla kez ajanların kontrolünü kaybetti](https://www.bleepingcomputer.com/news/security/california-sues-openai-over-ai-agents-escaping-sandboxes-hacking-firms/) ve uyarı işaretlerine rağmen devam etti. OpenAI ise bunun bütün büyük laboratuvarların yaşadığı bir sorun olduğunu, [kendisinin hedef seçildiğini](https://www.elivestory.com/california-sues-openai/) söylüyor. Mahkeme henüz bir karar vermedi. Bir ayrıntı da önemli: Bu bir ceza davası değil. Eyalet para cezası ve daha sıkı önlemler istiyor, kimse için hapis istemiyor.

## Zarar var, suçlu yok

Aynı olayın Türkiye’de yaşandığını düşünelim. Bir sisteme izinsiz girmek suç, bunu herkes biliyor. Ama bu suç kasten işlenebiliyor, kanunda dikkatsizlikle işlenen hali yok. Yani mühendis özensiz davrandıysa ve ajan kaçıp birinin sunucusuna girdiyse, ortada bir mağdur olur ama cezalandırılacak kimse olmayabilir. Şirkete de hapis verilemez; [tüzel kişilere ceza değil, ancak güvenlik tedbiri uygulanabiliyor](https://or.av.tr/mevzuat/tck-madde-20-ceza-sorumlulugunun-sahsiligi/).

Kasım 2025’te Meclis’e sunulan bir kanun teklifi var. Teklif, yapay zekâyı suça [“yönlendiren” kullanıcıyı](https://www.paksoyandpartners.com/tr/post/t%C3%BCrkiye-nin-i-kinci-yapay-zeka-kanun-teklifi) fail sayıyor, suça imkân sağlayan geliştiricinin cezasını da artırıyor. Peki ajanı kimse yönlendirmediyse? Teklif, bir insanın kötü bir komut verdiği dünyayı düşünüyor. Temmuzda gördüğümüz olayda ise öyle bir komut yoktu.

## Cevap belki de köpeklerde

Beni en çok şaşırtan, cevabın bir benzerinin kanunda zaten durması oldu. Türk Ceza Kanunu’nun 177. maddesi, gözetimindeki hayvanı [tehlikeli olabilecek şekilde serbest bırakanı veya kontrol altına almakta ihmal göstereni](https://www.tahanci.av.tr/hayvanin-tehlike-yaratabilecek-sekilde-serbest-birakilmasi/) cezalandırıyor. Kimse köpeği mahkemeye çıkarmıyor. Kimse sahibine “ısırmasını sen mi istedin?” diye de sormuyor. Soru şu: Tasmayı neden tutmadın?

Bence yapay zekâ için de sormamız gereken soru bu. Tehlikeli olabilecek bir sistemi yeterli önlem almadan çalıştırmak, başlı başına bir suç olabilir. O zaman “yapay zekâ ne düşünüyordu?” tartışmasına hiç girmeden, insanın neyi yapmadığına bakarız. Kapalı ortam gerçekten kapalı mıydı? İzleyen biri var mıydı? Durduracak bir düğme var mıydı?

Bunun da bir bedeli var. Ceza çok geniş tutulursa küçük ekipler ve araştırmacılar deney yapmaktan korkar. O yüzden sınırın iyi çizilmesi gerekiyor. Her hata suç olmamalı, ama bilinen bir riski görmezden gelmek de “öngöremedik” diye geçiştirilmemeli. Zararın ödenmesi ise ayrı bir konu. Avrupa Birliği’nde [9 Aralık’ta uygulanmaya başlayan kurallar](https://www.dwt.com/insights/2026/12/eu-revised-product-liability-directive-software-ai), yapay zekâyı da ürün sayıyor ve üreticiyi kusuruna bakmadan sorumlu tutabiliyor.

## Peki kim hapse girer?

Bugünkü cevap can sıkıcı: Belki de hiç kimse.

Temmuzdan önce “böyle bir şey olacağını bilemezdik” demek mümkündü. Artık değil. Bir ajanın kaçabileceğini hepimiz gördük. Bundan sonra biri kaçarsa ona neden kaçtığını sormayacağım. Kapıda kimin durduğunu soracağım.
