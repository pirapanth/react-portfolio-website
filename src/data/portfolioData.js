import IMG_MOVIECLICK from '../assets/movieclick.png';
import IMG_CAPTION from '../assets/captiongenerator.png';
import IMG_LOAN from '../assets/loansystem.png';
import IMG_LEOHOTEL from '../assets/leohotel.png';
import IMG_STARSHOP from '../assets/starshop.png';
import IMG_ITHALI from '../assets/ithalishop.png';
import IMG_CRICPASS from '../assets/cricpass.png';

export const PROFILE = {
  name: 'Baskaran Pirapanth',
  shortName: 'Baskaran',
  role: 'Full-Stack Software Engineer',
  headline:
    'Building secure enterprise banking systems and scalable full-stack web applications with Java, Spring Boot, Angular, React, and Node.js.',
  email: 'pirapanthbaskaran@gmail.com',
  linkedin: 'https://www.linkedin.com/in/baskaranpirapanth/',
  github: 'https://github.com/pirapanth',
  summary:
    'Full-Stack Software Engineer with 2+ years of hands-on experience building enterprise core banking software and modern full-stack web applications. Specialized in Java, Spring Boot, Angular, React, and Node.js—with a strong focus on RESTful API design, data integrity, query optimization, and delivering reliable, user-focused software in Agile teams.',
};

export const WORK_EXPERIENCE = [
  {
    id: 'yoors-digital',
    role: 'Full-Stack Software Engineer',
    company: 'Yoors Digital',
    period: 'OCT 2024 – OCT 2026',
    current: true,
    highlights: [
      'Developed and optimized full-stack enterprise software using Java, Spring Boot, Angular, and AngularJS.',
      'Built and maintained core banking modules (Savings, Fixed Deposits, Gold Loans, and Lending).',
      'Designed and implemented restriction validation logic, improving data integrity and security.',
      'Integrated RESTful APIs and improved system performance for high-traffic production environments.',
      'Collaborated with cross-functional Agile teams to deliver secure, reliable, and compliant financial solutions.',
      'Conducted system bug resolution, query optimization, and Postman API testing to maintain high release quality.',
    ],
    stack: ['Java', 'Spring Boot', 'Angular', 'AngularJS', 'REST APIs', 'Oracle SQL', 'Postman'],
  },
  {
    id: 'king-sparrow',
    role: 'Software Engineer Intern',
    company: 'King Sparrow Group of Companies (Pvt) Ltd',
    period: 'Mar 2024 – Sep 2024',
    current: false,
    highlights: [
      'Developed and deployed web application features using JavaScript, React, Django, and REST APIs.',
      'Collaborated with senior software engineers to enhance application functionality and overall performance.',
      'Implemented code optimizations and utilized Git version control to streamline development workflows and team collaboration.',
    ],
    stack: ['JavaScript', 'React.js', 'Django', 'REST APIs', 'Git'],
  },
];

export const EDUCATION = [
  {
    id: 'bsc-cs',
    degree: 'Bachelor of Sicence in Computer Science',
    institution: 'Trincomalee Campus, EUSL',
    period: '2020 – 2023',
  },
  {
    id: 'gce-al',
    degree: 'G.C.E Advanced Level in Physical Science',
    institution: 'M.M.T.M.V, Thirukkovil',
    period: '2018',
  },
];

export const TECHNICAL_SKILLS = [
  {
    id: 'frontend',
    category: 'Frontend Technologies',
    skills: ['React.js', 'JavaScript', 'TypeScript', 'Angular', 'AngularJS', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    category: 'Backend & Frameworks',
    skills: [
      'Node.js',
      'Express.js',
      'Spring Boot',
      'REST APIs',
      'Full-Stack Architecture',
      'Microservices Concepts',
    ],
  },
  {
    id: 'databases',
    category: 'Databases',
    skills: ['MongoDB', 'MySQL', 'Oracle SQL', 'Oracle SQL Developer', 'Query Optimization'],
  },
  {
    id: 'languages',
    category: 'Programming & Scripting',
    skills: ['Java', 'JavaScript', 'TypeScript', 'Python', 'SQL'],
  },
  {
    id: 'devops',
    category: 'Testing, Servers & DevOps',
    skills: ['Postman', 'Git', 'Apache Tomcat', 'WildFly (JBoss)', 'CI/CD Concepts'],
  },
  {
    id: 'systems',
    category: 'Systems & IT Support',
    skills: ['System Support', 'Network Troubleshooting', 'Office 365'],
  },
];

export const SOFT_SKILLS = [
  'Leadership',
  'Team Collaboration',
  'Self-Driven Learner',
  'Clear Communication',
  'Creative Problem Solving',
  'Quick Adaptability',
];

export const PROJECTS = [
  {
    id: 1,
    title: 'Cric Pass',
    img: IMG_CRICPASS,
    description:
      'Full-stack web platform to digitize local cricket tournament administration, team registrations, and NIC-based player pass verification. Features dynamic React interfaces, Node.js/Express RESTful APIs on MongoDB Atlas, automated WhatsApp OTP verification (via Baileys), and multi-tier player transfer workflows with 14-day and 30-day notice periods to prevent match disputes.',
    technologies: [
      'React',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'REST APIs',
      'WhatsApp OTP Integration',
    ],
    liveUrl: 'https://cricpass.vercel.app/',
    repos: [
      { label: 'Frontend Repo', url: 'https://github.com/pirapanth/cricpass-frontend' },
      { label: 'Backend Repo', url: 'https://github.com/pirapanth/cricpass-backend' },
    ],
  },
  {
    id: 2,
    title: 'Movie Click Website',
    img: IMG_MOVIECLICK,
    description:
      'Movie discovery and streaming portal featuring the latest releases, trailers, and user account management.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    liveUrl: 'https://movie-click-web.netlify.app/',
    repos: [{ label: 'GitHub', url: 'https://github.com/pirapanth/movie-click-mern' }],
  },
  {
    id: 3,
    title: 'LEO Hotel Website',
    img: IMG_LEOHOTEL,
    description:
      'Hospitality and hotel information platform showcasing diverse destinations, premier services, and seasonal offers.',
    technologies: ['React.js', 'Vue.js'],
    liveUrl: 'https://leo-hotel.netlify.app/',
    repos: [{ label: 'GitHub', url: 'https://github.com/pirapanth/LEO-hotel-website' }],
  },
  {
    id: 4,
    title: 'Social Media Caption Generator',
    img: IMG_CAPTION,
    description:
      'Machine-learning application that automatically generates relevant captions for social media posts.',
    technologies: ['Python', 'Jupyter Notebook'],
    liveUrl: null,
    repos: [
      { label: 'GitHub', url: 'https://github.com/pirapanth/Social-media-caption-generator' },
    ],
  },
  {
    id: 5,
    title: 'Loan Reconciliation System',
    img: IMG_LOAN,
    description:
      'Full-stack financial tool engineered to automate loan-related calculations and bank reconciliation workflows.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MySQL'],
    liveUrl: null,
    repos: [
      {
        label: 'GitHub',
        url: 'https://github.com/pirapanth/Bank-Advise-Loan-Reconciliation-System',
      },
    ],
  },
  {
    id: 6,
    title: 'Star Shop E-Commerce Website',
    img: IMG_STARSHOP,
    description:
      'E-commerce storefront enabling customers to browse products, place orders, and publish verified product reviews.',
    technologies: ['WordPress'],
    liveUrl: null,
    repos: [{ label: 'GitHub', url: 'https://github.com/pirapanth/startshop' }],
  },
  {
    id: 7,
    title: 'Ithali Book Shop Management System',
    img: IMG_ITHALI,
    description:
      'Bookstore management system tracking inventory, sales transactions, and customer records.',
    technologies: ['React.js', 'Node.js', 'MySQL'],
    liveUrl: null,
    repos: [{ label: 'GitHub', url: 'https://github.com/pirapanth/bookshop-gitbash' }],
  },
];
