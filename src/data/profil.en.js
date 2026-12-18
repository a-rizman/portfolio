// angleška verzija, ista oblika kot profil.js samo prevedena besedila
// mail, slika, cv in povezave se vzamejo iz profil.js

import { profil as sl, povezave } from './profil.js';

export { povezave };

export const profil = {
  ...sl,
  vloga: 'Informatics Student, FERI',
  lokacija: 'Maribor, Slovenia',
  povzetek: [
    "I'm Aleks, a third-year student of Informatics and Communication Technologies at FERI in Maribor. I focus on databases, information systems and telecommunications.",
    "I enjoy building practical solutions, from SQL and NoSQL databases (MySQL, PostgreSQL, MongoDB) to Linux, Docker, programming in C# and Python, and working with web technologies. I'm interested in how different parts of a system work together while continuously learning new technologies.",
    "In my free time, I work on 3D printing projects. I'm currently looking for student work or an IT internship where I can contribute with a hands-on mindset and an understanding of both hardware and software.",
  ],
};

export const izobrazba = [
  {
    // Fakulteta
    naziv: "Bachelor's Programme in Informatics and Communication Technologies (Professional)",
    ustanova: 'Faculty of Electrical Engineering and Computer Science, University of Maribor',
    kraj: 'Maribor',
    od: 'Oct 2024',
    do: 'Present',
    opis: 'Professional higher education programme, currently in the 3rd year, specialising in System Support for Informatics and Communication Technologies. The programme covers operating systems, servers, computer networks and databases.',
    oznake: ['system support', 'servers', 'networks', 'databases'],
    ikona: 'graduation-cap',
    logo: '',
  },
  {
    // Srednja šola
    naziv: 'Computer Technician',
    ustanova: 'Secondary School of Electrical Engineering and Computer Science',
    kraj: 'Ptuj',
    od: 'Sep 2020',
    do: 'Jun 2024',
    opis: 'Secondary education in computer science. The programme covered operating systems (Linux), databases (MySQL), web technologies (HTML, CSS, JavaScript) and the basics of programming in C++.',
    oznake: ['Linux', 'MySQL', 'web technologies', 'C++'],
    ikona: 'school',
    logo: '',
  },
];

export const izkusnje = [
  // Emitter Electronics
  {
    naziv: 'Electronics Assembly and Testing Assistant',
    podjetje: 'Emitter Electronics',
    kraj: 'Maribor',
    od: 'Jul 2024',
    do: 'Aug 2026',
    opis: 'Student work (800+ hours) in series assembly and testing of electronic modules and control units for fire engines and special-purpose vehicles.',
    tocke: [
      'Assembling and soldering electronic components onto circuit boards according to assembly drawings.',
      'Loading pre-written firmware onto the units.',
      'Performing visual inspections, quality control and functional testing according to instructions using a multimeter and test benches.',
    ],
    oznake: ['electronics', 'hardware testing', 'quality control'],
    logo: '/logos/emitter.svg',
    ikona: 'briefcase-business',
  },
  // Trace IS
  {
    naziv: 'IT Intern',
    podjetje: 'Trace Solutions',
    kraj: 'Ormož',
    od: 'May 2023',
    do: 'Jun 2023',
    opis: 'Secondary school IT internship covering hardware preparation, system installation and website maintenance.',
    tocke: [
      'Assembling computer hardware and a server, while assisting with installation into a server rack alongside a UPS unit.',
      'Installing Windows, Windows Server (following guidelines) and office software, as well as performing basic network setup.',
      'Editing pages and text in WordPress, adding images and updating plugins.',
    ],
    oznake: ['computer hardware', 'Windows', 'Windows Server', 'website maintenance', 'WordPress'],
    logo: '/logos/traceis.svg',
    ikona: 'briefcase-business',
  },
];

// Področja pod veščinami
export const podrocja = [
  { naziv: 'Databases', opis: 'Working with relational (SQL) and NoSQL databases (MySQL, PostgreSQL, MongoDB), from schema design to queries.', ikona: 'database' },
  { naziv: 'Linux and servers', opis: 'Setting up and managing servers (Linux, Windows Server) and working with Docker containers.', ikona: 'server' },
  { naziv: 'Programming', opis: 'Developing in C# and Python, and working with web technologies from front end to back end.', ikona: 'code-xml' },
  { naziv: 'Hardware and electronics', opis: 'Assembling computers and servers, soldering components and testing electronic modules and controllers.', ikona: 'cpu' },
];

export const vescine = [
  // Podatkovne baze
  {
    naslov: 'Databases',
    seznam: [
      { ime: 'MySQL', ikona: 'mysql', raven: 'aktivno', opis: 'Schema modelling and SQL queries (studies)' },
      { ime: 'PostgreSQL', ikona: 'postgresql', raven: 'projekti', opis: 'Relational databases, queries and views (university projects)' },
      { ime: 'MongoDB', ikona: 'mongodb', raven: 'osnove', opis: 'Document databases and basic queries' },
    ],
  },
  // Sistemi in orodja
  {
    naslov: 'Systems and tools',
    seznam: [
      { ime: 'Git', ikona: 'git', raven: 'aktivno', opis: 'Version control and working on GitHub' },
      { ime: 'Linux', ikona: 'linux', raven: 'projekti', opis: 'Command line and basic server administration' },
      { ime: 'Docker', ikona: 'docker', raven: 'osnove', opis: 'Containers for development environments' },
      { ime: 'Windows Server', ikona: '', kratica: 'WS', raven: 'osnove', opis: 'Server installation following guidelines (internship)' },
    ],
  },
  // Programiranje in splet
  {
    naslov: 'Programming and web',
    seznam: [
      { ime: 'HTML and CSS', ikona: 'html5', raven: 'aktivno', opis: 'Responsive websites (personal portfolio)' },
      { ime: 'C#', ikona: '', kratica: 'C#', raven: 'projekti', opis: 'Object-oriented programming in .NET (university projects)' },
      { ime: 'JavaScript', ikona: 'javascript', raven: 'projekti', opis: 'Website interactivity without external libraries' },
      { ime: 'Python', ikona: 'python', raven: 'osnove', opis: 'Scripting and data processing' },
      { ime: 'REST API', ikona: '', kratica: 'API', raven: 'osnove', opis: 'Using and building basic APIs' },
    ],
  },
];

// Jeziki
export const jeziki = [
  { jezik: 'Slovenian', raven: 'Native', opis: 'Excellent spoken and written communication.', zastava: '/flags/si.svg' },
  { jezik: 'English', raven: 'B1', opis: 'Understanding technical documentation, with basic spoken and written communication at work.', zastava: '/flags/en.svg' },
  { jezik: 'Croatian', raven: 'A2', opis: 'Basic understanding of everyday speech and simple communication.', zastava: '/flags/hr.svg' },
];

// Projekti, kategorija je za filtre, slika ni obvezna
export const projekti = [
  {
    naslov: 'Personal portfolio',
    kategorija: 'Web',
    leto: '2026',
    opis: 'My personal website featuring my background, experience and projects. Static, fast and built with no unnecessary runtime dependencies.',
    tehnologije: ['Astro', 'CSS', 'JavaScript'],
    koda: 'https://github.com/a-rizman',
    demo: '',
    slika: '/projects/portfolio.webp',
    ikona: 'globe',
  },
];
