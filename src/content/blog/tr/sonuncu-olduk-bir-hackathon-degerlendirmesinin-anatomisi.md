---
title: "Sonuncu olduk: bir hackathon değerlendirmesinin anatomisi"
description: >-
  Geçen hafta dört kişilik bir ekiple bir akıllı şehir hackathonuna katıldık. On
  iki saat çalıştık, bir sistem kurduk, sunduk ve sonuncu olduk.


  Kaybetmek hackathonların doğal bir parçası. Bu yazıyı kaybettiğimiz için
  yazmıyorum. Projemizin nasıl değerlendirildiğini, yani nasıl
  değerlendirilmediğini kayda geçirmek için yazıyorum. Ne yaptığımızı,
  değerlendirmede ne olduğunu ve bundan sonraki yarışmalar için ne önerdiğimizi
  sırayla anlatacağım.
date: 2026-12-16
updated: 2026-12-16
tags:
  - hackathon
draft: false
---
## Ne yaptık

Problemimiz tek bir soruydu: **kış gecesi olan bir depremden sonra, yıkılmış bir apartmanın içinde kaç kişi olabilir?**

Gece 03:00'te herkes evdedir ve uyur. Arama ekibi bir enkazın önüne geldiğinde bu sorunun cevabı, kaç kişiyle, ne kadar süre ve hangi binada önce arayacağını belirler. Bugün bu soruya hızlı ve güvenilir bir cevap yok; nüfus kaydı kimin o gece evde olduğunu söylemez.

Kurduğumuz sistem, AYAZ, cevabı iki kaynaktan çıkarıyor:

- **Akıllı sayaç:** Gece 03:00'te uyuyan dolu bir ev ile boş bir ev aynı elektriği harcar. Bu yüzden model o anki tüketime değil, akşamın desenine bakıyor. Hane başına "evde biri var mı" olasılığını tahmin ediyor ve binayı binlerce kez simüle ederek tek bir sayı yerine bir aralık veriyor.
- **Apartman girişi kamerası:** Görüntüyü cihazın içinde işliyor, yüzleri bulanıklaştırıyor, kimseyi tanımıyor; sadece giren ve çıkan kişi sayısını gönderiyor.
- **Olasılıksal birleştirme:** İki kaynak birbirini doğrularsa aralık daralıyor. Uyuşmazlarsa sistem bunu saklamıyor, aralığı genişletip "kontrol edin" diyor.

Projenin merkezinde gizlilik vardı:

- **Normal gün:** Hiçbir tahmin dışarı çıkmıyor.
- **Kilit:** Veriler bir "kilidin" arkasında duruyor ve kilidi sadece Kandilli'nin yayınladığı gerçek bir deprem açıyor. Kilit iki saat sonra kendiliğinden kapanıyor ve her bakış silinemeyen bir denetim kaydına geçiyor.
- **En küçük birim:** Bina. Hangi dairede kim olduğu hiçbir zaman söylenmiyor.

Bir de dürüstlük ilkesi koyduk: sistem bilmediğini söylüyor. Kesin sayı yerine aralık veriyor, verisi olmayan binayı "boş" saymıyor, gri gösteriyor ve "veri yok, insan olmadığı anlamına gelmez" diyor.

Teknik tarafta, on saatlik bir yarışma için iddialı bir iş çıkardık:

- **Gerçek veride sınama:** Doluluk modelini, doluluğu elle işaretlenmiş gerçek ev verisinde (ETH Zürih ECO veri seti), modelin hiç görmediği evlerde sınadık: AUC 0,89. Örneğin küçük olduğunu da sunumda söyledik.
- **Otomatik kontroller:** 300'e yakın otomatik test, her değişiklikte çalışan sürekli entegrasyon, kamera görüntüsünün diske yazılmadığını denetleyen bir gizlilik kontrolü.
- **Demo:** Uçtan uca çalışan bir simülasyon ve 3B bir harita arayüzü.

Bunları "kazanmayı hak ediyorduk" demek için yazmıyorum. Bir projenin değerlendirilebilmesi için önce dinlenmesi gerektiğini anlatabilmek için yazıyorum.

## Değerlendirmede ne oldu

### 1. Proje dinlenmedi

Sunumdan sonra jüri üyesi, projeyi dinlemediğini bize açıkça söyledi. Ardından projemize en düşük puanı verdi.

Burada bir puanın düşük olmasına itiraz etmiyorum. İtiraz ettiğim şey, dinlenmemiş bir projenin puanlanmış olması. Dinlemeden verilen bir puan, projeye değil başka bir şeye verilmiş bir puandır.

### 2. Anlaşılmadı, ama tek bir soru sorulmadı

Jüri sunumu anlamadığını belirtti, ama tek bir soru sormadı.

Bir sunumu anlamamak mümkündür. Belki biz iyi anlatamadık, belki konu yoğundu. Ama değerlendirmenin bu durumdaki görevi sormaktır. Soru-cevap bölümü tam da bunun için vardır. Anlaşılmayan bir projeye soru sormadan puan vermek, anlaşılmama durumunu ekibin aleyhine sonuçlandırmak demektir.

### 3. "Özgünlük" puanlanırken özgün olan ödüllendirilmedi

Puanlamanın kriterlerinden biri özgünlüktü. Bizim gözlemimize göre ise yarışmadaki projelerin neredeyse tamamı, gerçek hayatta birebir karşılığı olan ya da daha önceki yarışmalarda ödül almış fikirlerdi.

Bir fikrin daha önce yapılmış olması kötü değildir; iyi uygulanmış bilinen bir fikir de değerlidir. Ama kriterin adı "özgünlük" ise, var olan ürünlerin tekrarının bu kriterden yüksek puan alması kriteri anlamsızlaştırır.

### 4. Konu bilgisi

Hackathonun konusu akıllı şehir ve afet hazırlığıydı. Sunumda ve sonrasındaki konuşmalarda, jürinin bu alandaki temel kavramlara hâkim olmadığı izlenimini edindik. Akıllı sayaç verisinin neden gece değil akşam okunması gerektiği, veriye erişimin neden bir kilitle sınırlandığı, aralık vermenin neden kesin sayı vermekten daha güvenli olduğu gibi konular projenin özüydü. Bunlar ya soru olarak gelmeli ya da puanlamaya yansımalıydı. İkisi de olmadı.

## Kendimize de baktık

Analitik bir yazı tek taraflı olmamalı. Kendi payımızı da tartıştık:

- **Kapsam değişikliği:** Gün ortasında mentor geri bildirimiyle kapsamı daralttık ve projenin önemli bir kısmını yeniden kurduk. Bu, sunuma hazırlık zamanımızı azalttı.
- **Yoğunluk:** Anlatmak istediğimiz şey fazlaydı: model, gizlilik kilidi, birleştirme, dürüstlük ilkeleri. Altı dakikaya sığdırmak için hikâyeleştirdik, ama yine de yoğun bir sunumdu.
- **Ürün mü, sistem mi:** Gösterişli bir ürün yerine güvenilir bir sistem kurmaya odaklandık. Kısa bir sunumda bu fark kolayca görünmeyebilir.

Bunların hiçbiri dinlenmemiş bir projeye en düşük puanı açıklamıyor. Ama bir sonraki yarışmada daha az şeyi daha net anlatmamız gerektiğini gösteriyor.

## Organizatörlere önerilerimiz

Bunları kırgınlıkla değil, bir sonraki ekiplerin aynı şeyi yaşamaması için yazıyoruz:

1\. **Kriterler önceden ve ağırlıklarıyla yayınlansın.** "Özgünlük" gibi bir kriterin neyi ölçtüğü tanımlansın.

2\. **Puan dökümü ekiplere verilsin.** Hangi kriterden kaç puan alındığını bilmeyen bir ekip, neyi geliştireceğini de bilemez.

3\. **Soru-cevap zorunlu olsun.** Jüri, en az bir soru sormadan bir projeyi puanlamasın.

4\. **Jüri konunun alanından gelsin.** Afet ve akıllı şehir temalı bir yarışmada en az bir jüri üyesi bu alanda çalışan biri olsun.

5\. **Özgünlük için kısa bir ön araştırma yapılsın.** Var olan ürünlerin ve önceki yarışmalarda ödül almış projelerin tekrarı ayırt edilsin.

## Sonra ne olacak

Sonuncu olduk, ama AYAZ'ı bırakmıyoruz. Gerçek bir apartman girişinde kamera doğruluğunu ölçmek, maliyeti düşürmek için cihaz tarafını küçük ve ucuz bir karta taşımak ve dağıtım şirketleriyle veri paylaşımının hukuki çerçevesini incelemek ilk adımlarımız.

Bir hackathonun değeri sıralamada değil, o on iki saatte ne öğrendiğinde. Biz çok şey öğrendik. Bunlardan biri de bu: bir fikri anlatmak, onu kurmak kadar emek ister ve bazen ikisini de doğru yapsanız bile karşınızda dinleyen olmayabilir.

---

*Projenin kodu ve ayrıntıları: \[[https://github.com/CikolataliPuding/HackathonGDG](https://github.com/CikolataliPuding/HackathonGDG)\]*