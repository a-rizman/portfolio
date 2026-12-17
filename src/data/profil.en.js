// angleška verzija, ista oblika kot profil.js samo prevedena besedila
// mail, slika, cv in povezave se vzamejo iz profil.js

import { profil as sl, povezave } from './profil.js';

export { povezave };

export const profil = {
  ...sl,
  vloga: 'Computer Science Student, FERI',
  lokacija: 'Maribor, Slovenia',
  povzetek: [
    "I'm Aleks, a third-year student of Informatics and Communication Technologies at FERI in Maribor. I am interested in databases, information systems and telecommunications.",
    'I enjoy hands-on work most, from SQL and NoSQL databases (MySQL, PostgreSQL, MongoDB) to Linux, Docker and programming in C#, Python and web technologies. I like understanding how systems work together, and I keep learning new technologies along the way.',
    'When I am not programming, I spend my time on 3D printing. I am currently open to student work or an IT internship where I can put my knowledge into practice and gain as much experience as possible.',
  ],
};

export const izobrazba = [
  {
    // Fakulteta
    naziv: 'Undergraduate study of Informatics and Communication Technologies (professional)',
    ustanova: 'Faculty of Electrical Engineering and Computer Science, University of Maribor',
    kraj: 'Maribor',
    od: 'Oct 2024',
    do: 'Present',
    opis: 'Professional higher education programme, currently in the 3rd year, majoring in System Support for Informatics and Communication Technologies. The programme covers operating systems, servers, computer networks and databases.',
    oznake: ['system support', 'servers', 'networks', 'databases'],
    ikona: 'graduation-cap',
    logo: '',
  },
  {
    // Srednja šola
    naziv: 'Computer Technician',
    ustanova: 'School of Electrical Engineering and Computer Science',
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
    opis: 'Student work (800+ hours) focused on practical electronics and testing. I inspected, assembled and tested electronic modules and control units for fire engines and special-purpose vehicles, as well as other electronic controllers and components.',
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
    opis: 'Secondary school internship focused on practical IT work. I assembled computer hardware and a server, installed and configured Windows and Windows Server, and maintained a website.',
    oznake: ['computer hardware', 'Windows', 'Windows Server', 'website maintenance', 'WordPress'],
    logo: '/logos/traceis.svg',
    ikona: 'briefcase-business',
  },
];

// Področja pod veščinami
export const podrocja = [
  { naziv: 'Databases', opis: 'Working with relational and NoSQL databases (MySQL, PostgreSQL, MongoDB), from schema design to queries.', ikona: 'database' },
  { naziv: 'Linux and servers', opis: 'Setting up and maintaining servers, Linux, Docker and Windows Server.', ikona: 'server' },
  { naziv: 'Programming', opis: 'C#, Python and web technologies, from front end to back end.', ikona: 'code-xml' },
  { naziv: 'Hardware and electronics', opis: 'Assembling computers and servers and testing electronic modules and controllers.', ikona: 'cpu' },
];

export const vescine = [
  // Podatkovne baze
  {
    naslov: 'Databases',
    seznam: [
      { ime: 'MySQL', ikona: 'mysql', raven: 75, leta: '3+', opis: 'Schema design, SQL queries and optimisation.' },
      { ime: 'PostgreSQL', ikona: 'postgresql', raven: 65, leta: '1+', opis: 'Relational databases, queries and views.' },
      { ime: 'MongoDB', ikona: 'mongodb', raven: 55, leta: '1+', opis: 'Document (NoSQL) databases and aggregations.' },
    ],
  },
  // Sistemi in orodja
  {
    naslov: 'Systems and tools',
    seznam: [
      { ime: 'Linux', ikona: 'linux', raven: 65, leta: '3+', opis: 'Command line work, managing servers and services.' },
      { ime: 'Docker', ikona: 'docker', raven: 50, leta: '1+', opis: 'Containers for developing and deploying applications.' },
      { ime: 'Windows Server', ikona: '', kratica: 'WS', raven: 50, leta: '1+', opis: 'Server installation and configuration.' },
      { ime: 'Git', ikona: 'git', raven: 65, leta: '2+', opis: 'Version control, branching and working on GitHub.' },
    ],
  },
  // Programiranje in splet
  {
    naslov: 'Programming and web',
    seznam: [
      { ime: 'C#', ikona: '', kratica: 'C#', raven: 65, leta: '2+', opis: '.NET applications and object-oriented programming.' },
      { ime: 'Python', ikona: 'python', raven: 60, leta: '2+', opis: 'Scripting, automation and data processing.' },
      { ime: 'REST API', ikona: '', kratica: 'API', raven: 55, leta: '1+', opis: 'Building and consuming REST APIs.' },
      { ime: 'HTML and CSS', ikona: 'html5', raven: 80, leta: '4+', opis: 'Responsive and well-structured websites.' },
      { ime: 'JavaScript', ikona: 'javascript', raven: 65, leta: '3+', opis: 'Interactivity and working with APIs.' },
    ],
  },
];

// Jeziki
export const jeziki = [
  { jezik: 'Slovenian', raven: 'Native', opis: 'Native speaker with excellent spoken and written communication.', zastava: '/flags/si.svg' },
  { jezik: 'English', raven: 'Professional working proficiency', opis: 'Understanding technical documentation and basic spoken and written communication at work.', zastava: '/flags/en.svg' },
  { jezik: 'Croatian', raven: 'Basic', opis: 'Basic understanding and communication.', zastava: '/flags/hr.svg' },
];

// Projekti, kategorija je za filtre, slika ni obvezna
export const projekti = [
  {
    naslov: 'Personal portfolio',
    kategorija: 'Web',
    leto: '2026',
    opis: 'My personal website presenting who I am, my experience and my projects. Static, fast and free of external dependencies.',
    tehnologije: ['Astro', 'CSS', 'JavaScript'],
    koda: 'https://github.com/a-rizman',
    demo: '',
    slika: '/projects/portfolio.webp',
    ikona: 'globe',
  },
  {
    // TODO: zamenjaj z resničnim projektom
    naslov: 'University project',
    kategorija: 'University',
    leto: '2025',
    opis: 'A short description of the project: what problem it solves and what my contribution was.',
    tehnologije: ['Java', 'MySQL'],
    koda: '',
    demo: '',
    slika: '',
    ikona: 'graduation-cap',
  },
];
