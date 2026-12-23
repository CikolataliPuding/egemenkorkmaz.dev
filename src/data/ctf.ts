// CTF soruları. Cevaplar bu repoda YOK: ctf.json yalnızca hash'leri ve bulmaca malzemelerini içerir.
import gen from './ctf.json';

type L = { tr: string; en: string };
export interface Challenge {
  id: string;
  level: 0 | 1 | 2 | 3;
  title: L;
  text: L;
  hint: L;
  code?: string;
  files?: string[];
}
export const POINTS = [10, 25, 50, 100] as const;
export const LEVELS: L[] = [
  { tr: 'Isınma', en: 'Warm-up' },
  { tr: 'Kolay', en: 'Easy' },
  { tr: 'Orta', en: 'Medium' },
  { tr: 'Zor', en: 'Hard' },
];

const m = gen.m;
export const challenges: Challenge[] = [
  { id: 'welcome', level: 0, title: { tr: 'Hoş geldin', en: 'Welcome' }, text: { tr: 'Bayraklar hep böyle görünür. Bunu yukarıdaki kutuya yaz, ilk puanını al.', en: 'Flags always look like this. Type it in the box above and take your first points.' }, code: m.welcome, hint: { tr: 'Kopyala, yapıştır, gönder.', en: 'Copy, paste, submit.' } },
  { id: 'source', level: 0, title: { tr: 'Perde arkası', en: 'Behind the curtain' }, text: { tr: 'Tarayıcı sana sayfanın yalnızca güzel halini gösterir. Bir de yazıldığı hali var.', en: 'Your browser only shows you the pretty version of a page. There is also the version it was written in.' }, hint: { tr: 'Ctrl + U', en: 'Ctrl + U' } },
  { id: 'console', level: 0, title: { tr: 'Biri mırıldanıyor', en: 'Someone is mumbling' }, text: { tr: 'Bu sayfa açılırken geliştiricilere bir şey fısıldadı. Duydun mu?', en: 'When this page opened, it whispered something to developers. Did you hear it?' }, hint: { tr: 'F12, sonra Konsol sekmesi.', en: 'F12, then the Console tab.' } },
  { id: 'robots', level: 0, title: { tr: 'Robotlara not', en: 'A note for robots' }, text: { tr: 'Her site, arama motorlarına nerelere bakabileceklerini söyleyen bir dosya tutar. İnsanlar da okuyabilir.', en: 'Every site keeps a file telling search engines where they may look. Humans can read it too.' }, hint: { tr: 'Dosyanın adı sorunun başlığında saklı.', en: 'The file name is hiding in the title.' } },

  { id: 'base64', level: 1, title: { tr: 'Şifre sanılan şey', en: 'Not really encryption' }, text: { tr: 'Karışık görünüyor ama bir anahtarı bile yok.', en: 'It looks scrambled, but it doesn\'t even have a key.' }, code: m.base64, hint: { tr: '64 karakterlik bir alfabe.', en: 'An alphabet of 64 characters.' } },
  { id: 'rot13', level: 1, title: { tr: 'Sezar\'ın torunu', en: 'Caesar\'s grandchild' }, text: { tr: 'Alfabeyi tam ortadan ikiye böl, yarılarını yer değiştir.', en: 'Cut the alphabet in half and swap the halves.' }, code: m.rot13, hint: { tr: '26 harfin yarısı 13.', en: 'Half of 26 letters is 13.' } },
  { id: 'header', level: 1, title: { tr: 'Zarfın üstü', en: 'On the envelope' }, text: { tr: 'Sunucu sana bu sayfayı bir zarfla yolladı. Sen mektubu okudun, zarfın üstüne baktın mı?', en: 'The server sent you this page in an envelope. You read the letter, but did you look at the envelope?' }, hint: { tr: 'F12, Ağ sekmesi, sayfanın yanıt başlıkları. Ya da curl -I.', en: 'F12, Network tab, the page\'s response headers. Or curl -I.' } },
  { id: 'snowman', level: 1, title: { tr: 'Üç top', en: 'Three balls' }, text: { tr: 'Bu sayfada her mevsim kar yağar. Alttaki karı tut, yuvarla, üst üste üç top koy. Dostun sana bir şey söyleyecek.', en: 'It snows here in every season. Grab the snow at the bottom, roll it, and stack three balls. Your friend has something to tell you.' }, hint: { tr: 'Alt bilgideki ❄ kapalıysa aç. Cihazında "hareketi azalt" açıksa kar yağmaz; o zaman cevabı sayfanın JavaScript\'inde ara.', en: 'Turn on ❄ in the footer if it is off. If "reduce motion" is on, it won\'t snow; look for the answer in the page\'s JavaScript instead.' } },
  { id: 'meta', level: 1, title: { tr: 'Resmin arkası', en: 'Back of the picture' }, text: { tr: 'Eskiden fotoğrafların arkasına not düşülürdü. Bu resmin de arkası dolu.', en: 'People used to write notes on the back of photographs. This picture has one too.' }, files: ['gozcu.png'], hint: { tr: 'Dosyayı indir, metin düzenleyicide aç ya da exiftool / strings kullan.', en: 'Download the file and open it in a text editor, or use exiftool / strings.' } },

  { id: 'zerowidth', level: 2, title: { tr: 'Boş cümle', en: 'The empty sentence' }, text: { tr: `Bu cümlede${m.zerowidth} hiçbir şey yok. Kopyalayıp karakterlerini sayarsan fikrin değişebilir.`, en: `There is nothing${m.zerowidth} in this sentence. Copy it and count its characters, and you may change your mind.` }, hint: { tr: 'Genişliği sıfır olan iki farklı karakter var. İkisinden biri 0, öteki 1.', en: 'Two different characters have zero width. One of them is 0, the other is 1.' } },
  { id: 'morse', level: 2, title: { tr: 'Telgraf', en: 'Telegraph' }, text: { tr: 'Eski bir hattan geldi. Çözdüğün mesajı büyük harflerle, boşluksuz yaz: EK{MESAJ}', en: 'It came over an old line. Write the message in capitals without spaces: EK{MESSAGE}' }, files: ['mors.wav'], hint: { tr: 'Kısa ve uzun. Mesaj Türkçe, iki kelime.', en: 'Short and long. The message is two Turkish words.' } },
  { id: 'xor', level: 2, title: { tr: 'Tek tuş', en: 'One key' }, text: { tr: 'Her bayt aynı tek baytla XOR\'landı. Bayrağın nasıl başladığını zaten biliyorsun.', en: 'Every byte was XORed with the same single byte. You already know how a flag begins.' }, code: m.xor, hint: { tr: '256 ihtimal var, hepsini dene. Ya da ilk baytı E harfiyle XOR\'la.', en: 'There are 256 options, so try them all. Or XOR the first byte with the letter E.' } },
  { id: 'vigenere', level: 2, title: { tr: 'Logonun adı', en: 'The logo\'s name' }, text: { tr: 'Üç yüz yıl kırılamadığı söylenen bir şifre. Anahtarı, bu sitenin logosunun adı.', en: 'A cipher said to have resisted for three hundred years. The key is the name of this site\'s logo.' }, code: m.vigenere, hint: { tr: 'Logonun adı commit geçmişinde ve logo.svg dosyasında yazıyor. Türkçe karaktersiz, büyük harflerle kullan.', en: 'The name is in the commit history and in logo.svg. Use capitals and plain ASCII letters.' } },
  { id: 'jwt', level: 2, title: { tr: 'Zayıf mühür', en: 'Weak seal' }, text: { tr: 'Bu jetonu imzalayan kişi anahtar olarak yaygın bir İngilizce parola seçmiş. Bayrak: EK{parola}', en: 'Whoever signed this token chose a common English password as the key. The flag is EK{password}' }, code: m.jwt, hint: { tr: 'HS256 imzası çevrimdışı denenebilir: hashcat -m 16500 ya da küçük bir betik ve rockyou listesi. Mevsime uygun bir kelime.', en: 'HS256 can be guessed offline: hashcat -m 16500, or a small script with the rockyou list. The word fits the season.' } },
  { id: 'git', level: 2, title: { tr: 'Sildim sandım', en: 'I thought I deleted it' }, text: { tr: 'Bu sitenin kodu GitHub\'da açık. Bir ara yanlış bir dosya eklenmiş, sonra silinmiş. Gerçek sızıntıların çoğu da böyle başlar.', en: 'The code of this site is public on GitHub. At some point a wrong file was added and then deleted. Many real leaks start this way.' }, hint: { tr: 'git log --diff-filter=D --name-only', en: 'git log --diff-filter=D --name-only' } },

  { id: 'spectrogram', level: 3, title: { tr: 'Sesi görmek', en: 'Seeing sound' }, text: { tr: 'Kulağa cızırtı gibi geliyor. Belki de kulakla dinlenecek bir şey değildir. (Sesi kıs.)', en: 'It sounds like static. Maybe it isn\'t meant for ears. (Turn the volume down.)' }, files: ['uzaydan.wav'], hint: { tr: 'Audacity\'de parçayı spektrogram görünümüne al.', en: 'Switch the track to spectrogram view in Audacity.' } },
  { id: 'lsb', level: 3, title: { tr: 'Gece gökyüzü', en: 'Night sky' }, text: { tr: 'Gökyüzünde bir mesaj var ama yıldızlarda değil. Renklerin fark edilmeyecek kadar küçük bir parçasında.', en: 'There is a message in this sky, but not in the stars. It sits in a part of the colour too small to notice.' }, files: ['gece.png'], hint: { tr: 'Kırmızı kanalın en önemsiz biti, sol üstten başlayarak satır satır. 8 bit bir harf.', en: 'The least significant bit of the red channel, row by row from the top left. Eight bits make a letter.' } },
  { id: 'prng', level: 3, title: { tr: 'Saate güvenmek', en: 'Trusting the clock' }, text: { tr: 'Bayrak aşağıdaki kodla şifrelendi. Tek bildiğin, bunun 1 Ocak 2026\'da (UTC) olduğu.', en: 'The flag was encrypted with the code below. All you know is that it happened on 1 January 2026 (UTC).' }, code: `let s = Math.floor(Date.now() / 1000);\nconst next = () => ((s = (Math.imul(s, 1103515245) + 12345) & 0x7fffffff) >>> 16) & 255;\nconst out = Buffer.from(flag).map((b) => b ^ next()).toString('hex');\n\n// ${m.prng}`, hint: { tr: 'Bir günde yalnızca 86.400 saniye var.', en: 'A day has only 86,400 seconds.' } },
  { id: 'rsa', level: 3, title: { tr: 'Komşu asallar', en: 'Neighbouring primes' }, text: { tr: '1024 bitlik RSA. Anahtarı üreten, iki asalı birbirine çok yakın seçmiş.', en: '1024-bit RSA. Whoever generated the key picked two primes very close to each other.' }, code: `n = ${m.rsa.n}\ne = ${m.rsa.e}\nc = ${m.rsa.c}`, hint: { tr: 'Fermat\'nın çarpanlara ayırma yöntemi. √n\'den başla. Çıkan sayıyı baytlara çevir.', en: 'Fermat\'s factorization method. Start from √n. Turn the resulting number into bytes.' } },
  { id: 'wasm', level: 3, title: { tr: 'Kilit', en: 'The lock' }, text: { tr: 'Bu küçük WebAssembly modülü doğru bayrağı görünce 1, yanlışta 0 döndürüyor. Bayrağın kendisi içinde yazmıyor ama tarifi yazıyor.', en: 'This tiny WebAssembly module returns 1 for the right flag and 0 otherwise. The flag itself isn\'t inside, but the recipe is.' }, files: ['kilit.wasm'], hint: { tr: 'wasm2wat ile aç. Bellekte 1024. adresteki tabloyu, döngüdeki işlemlerin tersiyle geri çevir.', en: 'Open it with wasm2wat. Take the table at memory address 1024 and undo the operations in the loop.' } },
];

export const total = challenges.reduce((n, c) => n + POINTS[c.level], 0);
export { gen };
