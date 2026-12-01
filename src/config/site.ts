// Sitenin genel ayarları. TODO işaretli yerleri kendi bilgilerinle güncelle.
export const SITE = {
  url: 'https://egemenkorkmaz.dev',
  author: 'Egemen Korkmaz',
  github: 'https://github.com/CikolataliPuding',
  linkedin: 'https://www.linkedin.com/in/egemen-korkmaz/',
  // Cloudflare Email Routing ile kişisel kutuya yönlendirilecek
  email: 'merhaba@egemenkorkmaz.dev',
  // CV eklemek için: public/cv.pdf dosyasını koy ve bunu '/cv.pdf' yap
  cv: null as string | null,
  // Projeler sayfasındaki otomatik GitHub listesinde gösterilmeyecek repolar.
  // Alternatif: GitHub'da repoya "hide-from-site" konusunu (topic) eklemek.
  hiddenRepos: ['CSI-Fall-Detector-Simulator', 'portfolio-risk-analytics'],
};
