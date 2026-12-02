---
title: Post-Kuantum Kriptografi Nedir?
description: Kuantum bilgisayarlar bugünkü şifrelemeyi tehdit ediyor. Peki çözüm ne?
date: 2026-12-02
updated: 2026-12-02
tags:
  - security
  - cryptography
  - post-quantum
draft: false
sources:
  - title: NIST Releases First 3 Finalized Post-Quantum Encryption Standards
    author: NIST
    url: https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards
  - title: NIST Selects HQC as Fifth Algorithm for Post-Quantum Encryption
    author: NIST
    url: https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption
  - title: Post-Quantum Cryptography projesi
    author: NIST CSRC
    url: https://csrc.nist.gov/projects/post-quantum-cryptography
    note: FIPS 203, 204, 205 ve IR 8547 belgelerine buradan ulaşılabilir
  - title: Post-quantum cryptography
    author: Cloudflare
    url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/
---

## Sorun ne?

İnternette her gün kullandığımız şifreleme, yani HTTPS, VPN ve dijital imzalar, büyük ölçüde RSA ve eliptik eğri kriptografisine (ECC) dayanır. Bu algoritmalar klasik bilgisayarlara karşı güçlüdür. Ancak yeterince büyük bir kuantum bilgisayar, Shor algoritmasıyla ikisini de kırabilir.

Böyle bir kuantum bilgisayar henüz yok. Ama saldırganlar bugün şifreli verileri toplayıp ileride çözmeyi bekleyebilir. Buna "şimdi topla, sonra çöz" saldırısı denir. Uzun yıllar gizli kalması gereken veriler için tehdit bugünden başlıyor.

## Post-kuantum kriptografi nedir?

Post-kuantum kriptografi (PQC), hem klasik hem de kuantum bilgisayarlara karşı dayanıklı olacak şekilde tasarlanmış algoritmalardır. Önemli bir nokta: PQC'yi kullanmak için kuantum bilgisayara gerek yok. Bu algoritmalar bugünkü bilgisayarlarımızda, telefonlarımızda ve sunucularımızda çalışır. Sadece kuantum bilgisayarların da kolay çözemeyeceği farklı matematik problemlerine dayanırlar.

## NIST'in seçtiği algoritmalar

ABD Ulusal Standartlar ve Teknoloji Enstitüsü (NIST) bu süreci yıllardır yürütüyor. 13 Ağustos 2024'te ilk üç post-kuantum standardının son sürümlerini yayımladı:

- **ML-KEM (FIPS 203):** Anahtar değişimi için. Eski adı Kyber. İki tarafın güvenli bir ortak anahtar oluşturmasını sağlar.
- **ML-DSA (FIPS 204):** Dijital imzalar için ana standart. Eski adı Dilithium.
- **SLH-DSA (FIPS 205):** Hash fonksiyonlarına dayanan, yedek niteliğinde bir imza algoritması.

Bunların yanında iki algoritma daha yolda:

- **FN-DSA (FIPS 206):** Falcon'a dayanır. NIST'in imza standartları arasında en küçük imzaları üretir; aynı güvenlik seviyesinde ML-DSA'ya göre kabaca 3-4 kat daha küçüktür. Henüz son hali yayımlanmadı.
- **HQC:** Mart 2025'te ML-KEM'e yedek olarak seçildi. Farklı bir matematiğe dayandığı için ML-KEM'de bir zayıflık bulunursa bu fark önemli olabilir.

## Hangi matematiğe dayanıyorlar?

ML-KEM ve ML-DSA "kafes" (lattice) problemlerine dayanır. Kabaca, çok boyutlu bir ızgarada gürültü eklenmiş bir noktanın en yakın ızgara noktasını bulmak gibi düşünebilirsin. Boyut yüzlerce olunca bu iş hem klasik hem kuantum bilgisayarlar için çok zorlaşır. SLH-DSA yalnızca hash fonksiyonlarının güvenliğine, HQC ise hata düzelten kodlara dayanır.

## Peki AES gibi simetrik şifreler?

Simetrik şifreleme çok daha az etkilenir. Yeterince uzun anahtarla AES-256 kuantuma dayanıklı kabul ediliyor ve şimdilik bu tür algoritmaları değiştirme gündemi yok. Asıl değişmesi gereken, RSA ve ECC gibi açık anahtarlı sistemler.

## Geçiş şimdiden başladı

Büyük tarayıcılar ve Cloudflare gibi altyapı sağlayıcıları, TLS bağlantılarında klasik algoritma ile ML-KEM'i birlikte kullanan "hibrit" anahtar değişimini zaten destekliyor. Yani bu yazıyı okurken bağlantın büyük ihtimalle kısmen post-kuantum korumalı.

Takvim de netleşti. NIST, 27 Ekim 2026'da IR 8547'nin son halini yayımladı. Buna göre kuantuma karşı savunmasız tüm onaylı açık anahtar algoritmaları, anahtar boyutundan bağımsız olarak 2030'dan sonra kullanımdan kaldırılıyor, 2035'ten sonra yasaklanıyor.

## Zorluklar

PQC'nin bedeli boyut. Post-kuantum anahtarlar ve imzalar RSA veya ECC'ye göre çok daha büyük. Örneğin ML-DSA-65 imzaları yaklaşık 3,3 kilobayt. Bu durum sertifika zincirlerini, IoT cihazlarını ve düşük bant genişlikli sistemleri zorlayabilir. Ayrıca algoritmalar yeni; uygulama hataları ve yan kanal saldırılarına karşı dikkatli olmak gerekiyor.

## Ne yapmalı?

- Sistemlerinde hangi kriptografinin kullanıldığını listele.
- Kütüphanelerini güncel tut; OpenSSL gibi araçlar ML-KEM desteği eklemeye başladı.
- Mümkün olan yerde hibrit TLS'i etkinleştir.
- Kriptografiyi kolay değiştirilebilir şekilde tasarla ("kripto çeviklik").

## Sonuç

Post-kuantum kriptografi uzak bir gelecek meselesi değil, geçiş bugün yaşanıyor. Kuantum bilgisayarların ne zaman geleceğini bilmiyoruz, ama hazırlıklı olmak için beklememize gerek yok.
