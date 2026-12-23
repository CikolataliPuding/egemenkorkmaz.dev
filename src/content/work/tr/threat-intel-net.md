---
summary: Honeypot'lara düşen saldırıları puanlayıp ne yapılacağına kademeli karar veren dağıtık bir sistem.
role: Ekip lideri ve mimar
team: 5 kişi
period: Eylül 2026'dan beri
status: Geliştiriliyor
---

## Problem

Bir honeypot'a gün boyu bağlantı gelir ve çoğu gürültüdür. Her birini engellemek de, her birine insanın bakması da mümkün değil. Asıl soru, hangisinin otomatik engelleneceği, hangisinin bir analiste sorulacağı ve hangisinin yalnızca izleneceği.

## Yaklaşım

Sensörler olayları bir mesaj kuyruğuna yazıyor. Merkezdeki motor bunları ortak bir biçime çeviriyor, puanlıyor ve karar veriyor: otomatik engelle, analiste sor, izle ya da alarm ver.

- **Engeller süreli:** Her engel kendiliğinden kalkıyor. Yanlış bir karar sonsuza kadar sürmüyor.
- **İç ağ ayrı bir kural:** İç ağdaki bir honeypot'a dokunan biri zaten içeridedir. Puan formülü bu durumda düşük çıkıyor, yani sistem tam sessiz kalmaması gereken yerde sessiz kalacaktı. O yüzden iç ağda karar puana değil bölgeye bakıyor: her zaman alarm.
- **Kararlar yazılı:** Her mimari karar, elenen seçenekleri ve gerekçesiyle ayrı bir belgede duruyor.

## Benim payım

Ekibi yönetiyorum ve mimariden sorumluyum. Teknik şartnameyi, görev dağılımını ve CI'ı kurdum. Motorun çekirdeğini yazdım: normalizasyon, ağırlıklı puanlama, karar politikası ve bunları kuyrukla birleştiren ilk uçtan uca akış.

## Sonuç

İlk uçtan uca akış laboratuvar ortamında çalışıyor: saldırı simülasyonu, sensör, kuyruk, motor, karar.

## Eksikler

- Analist paneli henüz yok.
- Dış tehdit istihbaratı kaynakları ve ağ geçidindeki gerçek engelleme tamamlanmadı.
- Puanlama ağırlıkları gerçek trafikle ayarlanmadı.
