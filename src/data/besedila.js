// besedila na strani ki niso v profil.js (gumbi, naslovi, sporočila)
// vsako besedilo ima zraven vse tri jezike { sl, en, hr }

export const besedila = {
  naslov: { sl: 'CV in portfolio', en: 'CV and portfolio', hr: 'CV i portfolio' },
  univerza: {
    sl: 'Univerza v Mariboru, FERI',
    en: 'University of Maribor, FERI',
    hr: 'Sveučilište u Mariboru, FERI',
  },
  preskoci: { sl: 'Preskoči na vsebino', en: 'Skip to content', hr: 'Preskoči na sadržaj' },
  razdelki: { sl: 'Razdelki', en: 'Sections', hr: 'Odjeljci' },
  jezik: { sl: 'Jezik', en: 'Language', hr: 'Jezik' },
  meni: { sl: 'Meni', en: 'Menu', hr: 'Izbornik' },
  nav: [
    { sl: 'O meni', en: 'About me', hr: 'O meni' },
    { sl: 'Izobrazba', en: 'Education', hr: 'Obrazovanje' },
    { sl: 'Izkušnje', en: 'Experience', hr: 'Iskustvo' },
    { sl: 'Veščine', en: 'Skills', hr: 'Vještine' },
    { sl: 'Projekti', en: 'Projects', hr: 'Projekti' },
    { sl: 'Kontakt', en: 'Contact', hr: 'Kontakt' },
  ],
  prenesiCv: { sl: 'Prenesi CV', en: 'Download CV', hr: 'Preuzmi CV' },
  pozdrav: {
    sl: 'Podatkovne baze, sistemi in ',
    en: 'Databases, systems and ',
    hr: 'Baze podataka, sustavi i ',
  },
  pozdravHl: { sl: 'razvoj', en: 'development', hr: 'razvoj' },
  kontaktirajMe: { sl: 'Kontaktirajte me', en: 'Contact me', hr: 'Kontaktirajte me' },
  mojiProjekti: { sl: 'Moji projekti', en: 'My projects', hr: 'Moji projekti' },
  izobrazba: { sl: 'Izobrazba', en: 'Education', hr: 'Obrazovanje' },
  izobrazbaPod: {
    sl: 'Pregled mojega formalnega izobraževanja.',
    en: 'An overview of my formal education.',
    hr: 'Pregled mog formalnog obrazovanja.',
  },
  izkusnje: { sl: 'Delovne izkušnje', en: 'Work experience', hr: 'Radno iskustvo' },
  izkusnjePod: {
    sl: 'Delovne izkušnje in praksa, ki sem jih pridobil med šolanjem in študijem.',
    en: 'Work experience and internships gained during secondary school and university.',
    hr: 'Radno iskustvo i praksa koje sam stekao tijekom školovanja i studija.',
  },
  vescine: { sl: 'Veščine', en: 'Skills', hr: 'Vještine' },
  vescinePod: {
    sl: 'Področja, na katera se usmerjam, in tehnologije, ki jih uporabljam.',
    en: 'The areas I focus on and the technologies I use.',
    hr: 'Područja na koja se usmjeravam i tehnologije koje koristim.',
  },
  // ravni pri veščinah, ime in razlaga za legendo
  ravni: {
    aktivno: [
      { sl: 'Aktivno', en: 'Active', hr: 'Aktivno' },
      {
        sl: 'trenutna redna uporaba (delo, študij, aktualni projekti)',
        en: 'currently in regular use (work, studies, ongoing projects)',
        hr: 'redovita upotreba (posao, studij, aktualni projekti)',
      },
    ],
    projekti: [
      { sl: 'Projekti', en: 'Projects', hr: 'Projekti' },
      {
        sl: 'uporabljeno v konkretnih šolskih ali osebnih projektih',
        en: 'used in specific academic or personal projects',
        hr: 'korišteno u konkretnim školskim ili osobnim projektima',
      },
    ],
    osnove: [
      { sl: 'Osnove', en: 'Basics', hr: 'Osnove' },
      {
        sl: 'osnovno poznavanje s študija, vaj ali prakse',
        en: 'basic knowledge from studies, coursework or internship',
        hr: 'osnovno poznavanje sa studija, vježbi ili prakse',
      },
    ],
  },
  jeziki: { sl: 'Jeziki', en: 'Languages', hr: 'Jezici' },
  projekti: { sl: 'Projekti', en: 'Projects', hr: 'Projekti' },
  projektiPod: {
    sl: 'Izbor projektov, pri katerih sem sodeloval.',
    en: 'A selection of projects I have worked on.',
    hr: 'Izbor projekata na kojima sam radio.',
  },
  vse: { sl: 'Vse', en: 'All', hr: 'Svi' },
  filtriraj: { sl: 'Filtriraj projekte', en: 'Filter projects', hr: 'Filtriraj projekte' },
  koda: { sl: 'Koda', en: 'Code', hr: 'Kôd' },
  kontakt: { sl: 'Kontakt', en: 'Contact', hr: 'Kontakt' },
  kontaktPod: {
    sl: 'Za vprašanja, sodelovanje ali ponudbe študentskega dela in prakse mi lahko pišete prek spodnjega obrazca.',
    en: 'For student work, internships, collaboration or any questions, feel free to get in touch using the form below.',
    hr: 'Za pitanja, suradnju ili ponude studentskog posla i prakse možete mi pisati putem donjeg obrasca.',
  },
  ime: { sl: 'Ime', en: 'Name', hr: 'Ime' },
  eposta: { sl: 'E-pošta', en: 'Email', hr: 'E-pošta' },
  zadeva: { sl: 'Zadeva', en: 'Subject', hr: 'Predmet' },
  sporocilo: { sl: 'Sporočilo', en: 'Message', hr: 'Poruka' },
  poslji: { sl: 'Pošlji sporočilo', en: 'Send message', hr: 'Pošalji poruku' },
  opomba: {
    sl: 'Sporočilo se pošlje prek Web3Forms in se uporabi samo za odgovor.',
    en: 'Your message is sent via Web3Forms and only used to reply to you.',
    hr: 'Poruka se šalje putem Web3Forms i koristi se samo za odgovor.',
  },
  obvezno: { sl: 'Obvezno polje', en: 'Required field', hr: 'Obavezno polje' },
  napaka: {
    sl: 'Prosim, izpolni vsa polja in vpiši veljaven e-poštni naslov.',
    en: 'Please fill in all fields and enter a valid email address.',
    hr: 'Molim ispunite sva polja i upišite valjanu adresu e-pošte.',
  },
  // sporočila med pošiljanjem obrazca
  posiljam: { sl: 'Pošiljam …', en: 'Sending …', hr: 'Šaljem …' },
  poslano: {
    sl: 'Hvala, sporočilo je poslano. Odgovoril bom čim prej.',
    en: "Thank you, your message has been sent. I'll reply as soon as possible.",
    hr: 'Hvala, poruka je poslana. Odgovorit ću što prije.',
  },
  // za tem se izpiše še mail
  niPoslano: {
    sl: 'Sporočila ni bilo mogoče poslati. Poskusite znova ali mi pišite na',
    en: "The message couldn't be sent. Please try again or email me at",
    hr: 'Poruku nije bilo moguće poslati. Pokušajte ponovno ili mi pišite na',
  },
  dosegljiv: {
    sl: 'Dosegljiv sem tudi prek e-pošte, GitHuba in LinkedIna.',
    en: 'You can also reach me via email, GitHub or LinkedIn.',
    hr: 'Dostupan sam i putem e-pošte, GitHuba i LinkedIna.',
  },
};
