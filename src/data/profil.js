// vsa vsebina strani je tukaj, ostalo se zgradi samo
// besedilo ki je v vsakem jeziku drugačno je zapisano kot { sl, en, hr }
// kar je v vseh jezikih enako (mail, povezave, ikone, ravni) je zapisano samo enkrat

export const profil = {
  ime: 'Aleks',
  priimek: 'Rizman',
  vloga: {
    sl: 'Študent informatike, FERI',
    en: 'Informatics Student, FERI',
    hr: 'Student informatike, FERI',
  },
  // TODO: spremeni mail na lastno domeno ko jo kupiš
  email: 'aleks.rizman@gmail.com',
  // ključ za kontaktni obrazec (web3forms.com), je javen in ni skrivnost
  obrazecKljuc: '7070ccdb-83f0-4370-a0fd-fd7385fd1431',
  lokacija: { sl: 'Maribor, Slovenija', en: 'Maribor, Slovenia', hr: 'Maribor, Slovenija' },
  // TODO slika: daj jo v public/ in vpiši pot npr '/profil.webp'
  slika: '',
  // cv: pdf daj v public/cv/ in vpiši pot npr '/cv/Aleks-CV.pdf', če je prazno ni gumba
  cv: '',
  // okvirček nad naslovom v uvodu, če je prazno ('') se ne pokaže
  naVoljo: {
    sl: 'Na voljo za študentsko delo, prakso in projekte',
    en: 'Available for student work, internships and projects',
    hr: 'Dostupan za studentski posao, praksu i projekte',
  },
  povzetek: [
    {
      sl: 'Sem Aleks, študent 3. letnika informatike in tehnologij komuniciranja na FERI v Mariboru. Osredotočam se na podatkovne baze, informacijske sisteme in telekomunikacije.',
      en: "I'm Aleks, a third-year student of Informatics and Communication Technologies at FERI in Maribor. I focus on databases, information systems and telecommunications.",
      hr: 'Ja sam Aleks, student 3. godine studija informatike i komunikacijskih tehnologija na FERI-ju u Mariboru. Usmjeren sam na baze podataka, informacijske sustave i telekomunikacije.',
    },
    {
      sl: 'Najbolj me veseli delo na konkretnih rešitvah – od SQL in NoSQL baz (MySQL, PostgreSQL, MongoDB) do Linuxa, Dockerja, programiranja v jezikih C# in Python ter dela s spletnimi tehnologijami. Zanima me, kako posamezni deli sistema delujejo kot celota, pri tem pa sproti osvajam nove tehnologije.',
      en: "I enjoy building practical solutions, from SQL and NoSQL databases (MySQL, PostgreSQL, MongoDB) to Linux, Docker, programming in C# and Python, and working with web technologies. I'm interested in how different parts of a system work together while continuously learning new technologies.",
      hr: 'Najradije radim na konkretnim rješenjima – od SQL i NoSQL baza (MySQL, PostgreSQL, MongoDB) do Linuxa, Dockera, programiranja u C#-u i Pythonu te rada s web-tehnologijama. Zanima me kako pojedini dijelovi sustava funkcioniraju kao cjelina te usput usvajam nove tehnologije.',
    },
    {
      sl: 'V prostem času se ukvarjam s 3D tiskom. Trenutno iščem študentsko delo ali prakso na področju IT, kjer lahko s praktičnim pristopom ter razumevanjem strojne in programske opreme prispevam k vašim projektom.',
      en: "In my free time, I work on 3D printing projects. I'm currently looking for student work or an IT internship where I can contribute with a hands-on mindset and an understanding of both hardware and software.",
      hr: 'U slobodno vrijeme bavim se 3D ispisom. Trenutno tražim studentski posao ili praksu u IT-u, gdje mogu praktičnim pristupom te razumijevanjem hardvera i softvera pridonijeti vašim projektima.',
    },
  ],
};

export const povezave = [
  { ime: 'GitHub', uporabnik: 'a-rizman', url: 'https://github.com/a-rizman', ikona: 'github' },
  { ime: 'LinkedIn', uporabnik: 'aleks-rizman', url: 'https://www.linkedin.com/', ikona: 'linkedin' },
];

// Ikona: ime ikone iz lucide.dev ( 'graduation-cap', 'school', 'briefcase-business', 'laptop')
export const izobrazba = [
  {
    // Fakulteta
    naziv: {
      sl: 'Dodiplomski študij informatike in tehnologij komuniciranja (VS)',
      en: "Bachelor's Programme in Informatics and Communication Technologies (Professional)",
      hr: 'Preddiplomski stručni studij informatike i komunikacijskih tehnologija',
    },
    ustanova: {
      sl: 'Fakulteta za elektrotehniko, računalništvo in informatiko, UM',
      en: 'Faculty of Electrical Engineering and Computer Science, University of Maribor',
      hr: 'Fakultet elektrotehnike, računarstva i informatike, Sveučilište u Mariboru',
    },
    kraj: 'Maribor',
    od: { sl: 'okt. 2024', en: 'Oct 2024', hr: 'list. 2024.' },
    do: { sl: 'sedaj', en: 'Present', hr: 'danas' },
    // okvirček pod datumom
    opomba: {
      sl: 'Predvidena diploma 2027',
      en: 'Expected graduation 2027',
      hr: 'Očekivana diploma 2027.',
    },
    opis: {
      sl: 'Visokošolski strokovni študij, trenutno 3. letnik na smeri sistemska podpora informatiki in tehnologijam komuniciranja. Usmeritev obsega operacijske sisteme, strežnike, računalniška omrežja in podatkovne baze.',
      en: 'Professional higher education programme, currently in the 3rd year, specialising in System Support for Informatics and Communication Technologies. The programme covers operating systems, servers, computer networks and databases.',
      hr: 'Stručni studij, trenutno 3. godina na smjeru sistemska podrška informatici i komunikacijskim tehnologijama. Smjer obuhvaća operacijske sustave, poslužitelje, računalne mreže i baze podataka.',
    },
    oznake: {
      sl: ['sistemska podpora', 'strežniki', 'omrežja', 'podatkovne baze'],
      en: ['system support', 'servers', 'networks', 'databases'],
      hr: ['sistemska podrška', 'poslužitelji', 'mreže', 'baze podataka'],
    },
    ikona: 'graduation-cap',
    logo: '',
  },
  {
    // Srednja šola
    naziv: { sl: 'Tehnik računalništva', en: 'Computer Technician', hr: 'Tehničar za računalstvo' },
    ustanova: {
      sl: 'Elektro in računalniška šola',
      en: 'Secondary School of Electrical Engineering and Computer Science',
      hr: 'Elektrotehnička i računalna škola',
    },
    kraj: 'Ptuj',
    od: { sl: 'sept. 2020', en: 'Sep 2020', hr: 'ruj. 2020.' },
    do: { sl: 'jun. 2024', en: 'Jun 2024', hr: 'lip. 2024.' },
    opis: {
      sl: 'Srednješolsko izobraževanje na področju računalništva. Program je vključeval operacijske sisteme (Linux), podatkovne baze (MySQL), spletne tehnologije (HTML, CSS, JavaScript) in osnove programiranja v jeziku C++.',
      en: 'Secondary education in computer science. The programme covered operating systems (Linux), databases (MySQL), web technologies (HTML, CSS, JavaScript) and the basics of programming in C++.',
      hr: 'Srednjoškolsko obrazovanje u području računalstva. Program je obuhvaćao operacijske sustave (Linux), baze podataka (MySQL), web-tehnologije (HTML, CSS, JavaScript) i osnove programiranja u C++-u.',
    },
    oznake: {
      sl: ['Linux', 'MySQL', 'spletne tehnologije', 'C++'],
      en: ['Linux', 'MySQL', 'web technologies', 'C++'],
      hr: ['Linux', 'MySQL', 'web-tehnologije', 'C++'],
    },
    ikona: 'school',
    logo: '',
  },
];

export const izkusnje = [
  {
    // Emitter Electronics
    naziv: {
      sl: 'Asistent pri sestavljanju in testiranju elektronike',
      en: 'Electronics Assembly and Testing Assistant',
      hr: 'Asistent za sastavljanje i testiranje elektronike',
    },
    podjetje: 'Emitter Electronics',
    kraj: 'Maribor',
    od: { sl: 'jul. 2024', en: 'Jul 2024', hr: 'srp. 2024.' },
    do: { sl: 'avg. 2026', en: 'Aug 2026', hr: 'kol. 2026.' },
    opis: {
      sl: 'Študentsko delo (800+ ur) pri serijskem sestavljanju in testiranju elektronskih modulov ter krmilnih enot za gasilska in specialna vozila.',
      en: 'Student work (800+ hours) in series assembly and testing of electronic modules and control units for fire engines and special-purpose vehicles.',
      hr: 'Studentski posao (800+ sati) na serijskom sastavljanju i testiranju elektroničkih modula te upravljačkih jedinica za vatrogasna i specijalna vozila.',
    },
    // tocke pod opisom
    tocke: [
      {
        sl: 'Sestavljanje in spajkanje elektronskih komponent na vezja po načrtu.',
        en: 'Assembling and soldering electronic components onto circuit boards according to assembly drawings.',
        hr: 'Sastavljanje i lemljenje elektroničkih komponenti na tiskane pločice prema nacrtu.',
      },
      {
        sl: 'Nalaganje vnaprej pripravljene vdelane programske opreme (firmware) na enote.',
        en: 'Loading pre-written firmware onto the units.',
        hr: 'Učitavanje unaprijed pripremljenog ugrađenog softvera (firmware) na jedinice.',
      },
      {
        sl: 'Vizualni pregled, kontrola kakovosti in funkcionalno testiranje po navodilih z multimetrom in na testnih mizah.',
        en: 'Performing visual inspections, quality control and functional testing according to instructions using a multimeter and test benches.',
        hr: 'Vizualni pregled, kontrola kvalitete i funkcionalno testiranje prema uputama (multimetrom i na testnim stolovima).',
      },
    ],
    oznake: {
      sl: ['elektronika', 'testiranje strojne opreme', 'kontrola kakovosti'],
      en: ['electronics', 'hardware testing', 'quality control'],
      hr: ['elektronika', 'testiranje hardvera', 'kontrola kvalitete'],
    },
    logo: '/logos/emitter.svg',
    ikona: 'briefcase-business',
  },
  {
    // Trace IS
    naziv: { sl: 'Praktikant na področju IT', en: 'IT Intern', hr: 'Praktikant u području IT-a' },
    podjetje: 'Trace Solutions',
    kraj: 'Ormož',
    od: { sl: 'maj 2023', en: 'May 2023', hr: 'svi. 2023.' },
    do: { sl: 'jun. 2023', en: 'Jun 2023', hr: 'lip. 2023.' },
    opis: {
      sl: 'Srednješolska praksa na področju IT, ki je zajemala pripravo strojne opreme, nameščanje sistemov in urejanje spletne strani.',
      en: 'Secondary school IT internship covering hardware preparation, system installation and website maintenance.',
      hr: 'Srednjoškolska praksa u području IT-a koja je obuhvaćala pripremu hardvera, instalaciju sustava i uređivanje web-stranice.',
    },
    tocke: [
      {
        sl: 'Sestavljanje računalniške strojne opreme in strežnika ter sodelovanje pri namestitvi v strežniško omaro (rack) skupaj z enoto UPS.',
        en: 'Assembling computer hardware and a server, while assisting with installation into a server rack alongside a UPS unit.',
        hr: 'Sastavljanje računalnog hardvera i poslužitelja te sudjelovanje u ugradnji u poslužiteljski ormar (rack) zajedno s UPS-om.',
      },
      {
        sl: 'Nameščanje operacijskih sistemov Windows, Windows Server (po navodilih) in pisarniških programov ter osnovna nastavitev omrežja.',
        en: 'Installing Windows, Windows Server (following guidelines) and office software, as well as performing basic network setup.',
        hr: 'Instalacija operacijskih sustava Windows, Windows Server (prema uputama) i uredskih programa te osnovno podešavanje mreže.',
      },
      {
        sl: 'Urejanje spletnih strani in besedil v sistemu WordPress, dodajanje slik ter posodabljanje vtičnikov.',
        en: 'Editing pages and text in WordPress, adding images and updating plugins.',
        hr: 'Uređivanje web-stranica i tekstova u sustavu WordPress, dodavanje slika te ažuriranje dodataka.',
      },
    ],
    oznake: {
      sl: ['računalniška strojna oprema', 'Windows', 'Windows Server', 'urejanje spletnih strani', 'WordPress'],
      en: ['computer hardware', 'Windows', 'Windows Server', 'website maintenance', 'WordPress'],
      hr: ['računalni hardver', 'Windows', 'Windows Server', 'uređivanje web stranica', 'WordPress'],
    },
    logo: '/logos/traceis.svg',
    ikona: 'briefcase-business',
  },
];

// Področja pod veščinami
export const podrocja = [
  {
    naziv: { sl: 'Podatkovne baze', en: 'Databases', hr: 'Baze podataka' },
    opis: {
      sl: 'Delo z relacijskimi (SQL) in NoSQL bazami (MySQL, PostgreSQL, MongoDB), od načrtovanja shem do poizvedb.',
      en: 'Working with relational (SQL) and NoSQL databases (MySQL, PostgreSQL, MongoDB), from schema design to queries.',
      hr: 'Rad s relacijskim (SQL) i NoSQL bazama (MySQL, PostgreSQL, MongoDB), od dizajna sheme do upita.',
    },
    ikona: 'database',
  },
  {
    naziv: { sl: 'Linux in strežniki', en: 'Linux and servers', hr: 'Linux i poslužitelji' },
    opis: {
      sl: 'Postavitev in upravljanje strežnikov (Linux, Windows Server) ter delo s kontejnerji (Docker).',
      en: 'Setting up and managing servers (Linux, Windows Server) and working with Docker containers.',
      hr: 'Postavljanje i održavanje poslužitelja (Linux, Windows Server) te rad s kontejnerima (Docker).',
    },
    ikona: 'server',
  },
  {
    naziv: { sl: 'Programiranje', en: 'Programming', hr: 'Programiranje' },
    opis: {
      sl: 'Razvoj v jezikih C# in Python ter delo s spletnimi tehnologijami, od vmesnika do zaledja.',
      en: 'Developing in C# and Python, and working with web technologies from front end to back end.',
      hr: 'Razvoj u C#-u i Pythonu te rad s web-tehnologijama, od korisničkog sučelja do pozadinskog dijela.',
    },
    ikona: 'code-xml',
  },
  {
    naziv: {
      sl: 'Strojna oprema in elektronika',
      en: 'Hardware and electronics',
      hr: 'Hardver i elektronika',
    },
    opis: {
      sl: 'Sestavljanje računalnikov in strežnikov, spajkanje komponent ter testiranje elektronskih modulov in krmilnikov.',
      en: 'Assembling computers and servers, soldering components and testing electronic modules and controllers.',
      hr: 'Sastavljanje računala i poslužitelja, lemljenje komponenti te testiranje elektroničkih modula i upravljača.',
    },
    ikona: 'cpu',
  },
];

// raven: 'aktivno', 'projekti' ali 'osnove', razlaga je v besedila.js
// \u2011 je vezaj ki se ne prelomi v novo vrsto
export const vescine = [
  {
    // Podatkovne baze
    naslov: { sl: 'Podatkovne baze', en: 'Databases', hr: 'Baze podataka' },
    seznam: [
      {
        ime: 'MySQL',
        ikona: 'mysql',
        raven: 'aktivno',
        opis: {
          sl: 'Modeliranje shem in SQL\u2011poizvedbe (študij)',
          en: 'Schema modelling and SQL queries (studies)',
          hr: 'Modeliranje shema i SQL\u2011upiti (studij)',
        },
      },
      {
        ime: 'PostgreSQL',
        ikona: 'postgresql',
        raven: 'projekti',
        opis: {
          sl: 'Relacijske baze, poizvedbe in pogledi (študijski projekti)',
          en: 'Relational databases, queries and views (university projects)',
          hr: 'Relacijske baze, upiti i pogledi (studijski projekti)',
        },
      },
      {
        ime: 'MongoDB',
        ikona: 'mongodb',
        raven: 'osnove',
        opis: {
          sl: 'Dokumentne baze in osnovne poizvedbe',
          en: 'Document databases and basic queries',
          hr: 'Dokumentne baze i osnovni upiti',
        },
      },
    ],
  },
  {
    // Sistemi in orodja
    naslov: { sl: 'Sistemi in orodja', en: 'Systems and tools', hr: 'Sustavi i alati' },
    seznam: [
      {
        ime: 'Git',
        ikona: 'git',
        raven: 'aktivno',
        opis: {
          sl: 'Nadzor različic kode in delo na GitHubu',
          en: 'Version control and working on GitHub',
          hr: 'Kontrola verzija koda i rad na GitHubu',
        },
      },
      {
        ime: 'Linux',
        ikona: 'linux',
        raven: 'projekti',
        opis: {
          sl: 'Delo v terminalu in osnovno upravljanje strežnikov',
          en: 'Command line and basic server administration',
          hr: 'Rad u terminalu i osnovno upravljanje poslužiteljima',
        },
      },
      {
        ime: 'Docker',
        ikona: 'docker',
        raven: 'osnove',
        opis: {
          sl: 'Kontejnerji za razvojna okolja',
          en: 'Containers for development environments',
          hr: 'Kontejneri za razvojna okruženja',
        },
      },
      {
        ime: 'Windows Server',
        ikona: '',
        kratica: 'WS',
        raven: 'osnove',
        opis: {
          sl: 'Namestitev strežnika po navodilih (praksa)',
          en: 'Server installation following guidelines (internship)',
          hr: 'Instalacija poslužitelja prema uputama (praksa)',
        },
      },
    ],
  },
  {
    // Programiranje in splet
    naslov: { sl: 'Programiranje in splet', en: 'Programming and web', hr: 'Programiranje i web' },
    seznam: [
      {
        ime: { sl: 'HTML in CSS', en: 'HTML and CSS', hr: 'HTML i CSS' },
        ikona: 'html5',
        raven: 'aktivno',
        opis: {
          sl: 'Odzivne spletne strani (osebni portfolio)',
          en: 'Responsive websites (personal portfolio)',
          hr: 'Responzivne web\u2011stranice (osobni portfolio)',
        },
      },
      {
        ime: 'C#',
        ikona: '',
        kratica: 'C#',
        raven: 'projekti',
        opis: {
          sl: 'Objektno programiranje v ogrodju .NET (študijski projekti)',
          en: 'Object-oriented programming in .NET (university projects)',
          hr: 'Objektno programiranje u .NET-u (studijski projekti)',
        },
      },
      {
        ime: 'JavaScript',
        ikona: 'javascript',
        raven: 'projekti',
        opis: {
          sl: 'Interaktivnost spletnih strani brez zunanjih knjižnic',
          en: 'Website interactivity without external libraries',
          hr: 'Interaktivnost web-stranica bez vanjskih knjižnica',
        },
      },
      {
        ime: 'Python',
        ikona: 'python',
        raven: 'osnove',
        opis: {
          sl: 'Skripte in obdelava podatkov',
          en: 'Scripting and data processing',
          hr: 'Skripte i obrada podataka',
        },
      },
      {
        ime: 'REST API',
        ikona: '',
        kratica: 'API',
        raven: 'osnove',
        opis: {
          sl: 'Uporaba in osnovna izdelava vmesnikov',
          en: 'Using and building basic APIs',
          hr: 'Korištenje i osnovna izrada programskih sučelja',
        },
      },
    ],
  },
];

// Jeziki
export const jeziki = [
  {
    jezik: { sl: 'Slovenščina', en: 'Slovenian', hr: 'Slovenski' },
    raven: { sl: 'Materni jezik', en: 'Native', hr: 'Materinski jezik' },
    opis: {
      sl: 'Odlično ustno in pisno sporazumevanje.',
      en: 'Excellent spoken and written communication.',
      hr: 'Odlična usmena i pisana komunikacija.',
    },
    zastava: '/flags/si.svg',
  },
  {
    jezik: { sl: 'Angleščina', en: 'English', hr: 'Engleski' },
    raven: 'B1',
    opis: {
      sl: 'Razumevanje tehnične dokumentacije ter osnovno ustno in pisno sporazumevanje pri delu.',
      en: 'Understanding technical documentation, with basic spoken and written communication at work.',
      hr: 'Razumijevanje tehničke dokumentacije te osnovna usmena i pisana komunikacija na poslu.',
    },
    zastava: '/flags/en.svg',
  },
  {
    jezik: { sl: 'Hrvaščina', en: 'Croatian', hr: 'Hrvatski' },
    raven: 'A2',
    opis: {
      sl: 'Razumevanje vsakdanjega govora in preprosto sporazumevanje.',
      en: 'Basic understanding of everyday speech and simple communication.',
      hr: 'Razumijevanje svakodnevnog govora i jednostavno sporazumijevanje.',
    },
    zastava: '/flags/hr.svg',
  },
];

// Projekti, kategorija je za filtre (lahko si jo izmislis), slika ni obvezna
export const projekti = [
  {
    naslov: { sl: 'Osebni portfolio', en: 'Personal portfolio', hr: 'Osobni portfolio' },
    kategorija: { sl: 'Splet', en: 'Web', hr: 'Web' },
    leto: '2026',
    opis: {
      sl: 'Moja osebna spletna stran s predstavitvijo, izkušnjami in projekti. Statična, hitra in z minimalnim JavaScriptom brez zunanjih knjižnic v brskalniku.',
      en: 'My personal website featuring my background, experience and projects. Static, fast and built with no unnecessary runtime dependencies.',
      hr: 'Moja osobna web-stranica koja predstavlja moj profil, iskustvo i projekte. Statična, brza i bez nepotrebnih vanjskih knjižnica u pregledniku.',
    },
    tehnologije: ['Astro', 'CSS', 'JavaScript'],
    koda: 'https://github.com/a-rizman/portfolio',
    demo: '',
    slika: '/projects/portfolio.webp',
    ikona: 'globe',
  },
  {
    naslov: { sl: 'Zasebna letalska družba', en: 'Private airline database', hr: 'Privatna zrakoplovna tvrtka' },
    kategorija: { sl: 'Podatkovne baze', en: 'Databases', hr: 'Baze podataka' },
    leto: '2026',
    opis: {
      sl: 'Študijski projekt pri predmetu Podatkovne baze 2. Baza za zasebno letalsko družbo v PostgreSQL z 10 tabelami in prožilci ter meritve, kako na hitrost vplivajo omejitve, indeksi in denormalizacija.',
      en: 'University project for the Databases 2 course. A PostgreSQL database for a private airline with 10 tables and triggers, plus benchmarks of how constraints, indexes and denormalisation affect performance.',
      hr: 'Studijski projekt iz kolegija Baze podataka 2. Baza za privatnu zrakoplovnu tvrtku u PostgreSQL-u s 10 tablica i okidačima te mjerenja kako ograničenja, indeksi i denormalizacija utječu na brzinu.',
    },
    tehnologije: ['PostgreSQL', 'SQL', 'pgAdmin'],
    koda: 'https://github.com/a-rizman/private-airline-postgresql',
    demo: '',
    // del ER diagrama iz repozitorija
    slika: '/projects/letalska-druzba.webp',
    ikona: 'database',
  },
];
