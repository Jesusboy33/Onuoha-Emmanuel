export type ProjectCategory = 'web' | 'systems' | 'ai'
export type RoleKey = 'ros' | 'android' | 'web' | 'backend' | 'python' | 'junior'

export interface Project {
  id: string
  title: string
  shortTitle: string
  subtitle: string
  categories: ProjectCategory[]
  categoryLabel: string
  accent: string
  surface: string
  summary: string
  brief: string
  focus: string
  bullets: string[]
  stack: string[]
  rotation: number
  position: { left: string; top: string; width: string }
  repoUrl: string
  repoStatus: 'public' | 'listed'
  repoNote: string
}

export const PROFILE = {
  name: 'Onuoha Emmanuel',
  firstName: 'Emmanuel',
  surname: 'Onuoha',
  location: 'Aba, Nigeria',
  phoneDisplay: '+234 916 286 9841',
  phoneHref: 'tel:+2349162869841',
  whatsappUrl: 'https://wa.me/2349162869841',
  email: 'eonuoha419@gmail.com',
  secondaryEmail: 'valemmy2005@gmail.com',
  linkedin: 'https://www.linkedin.com/in/emmanuel-onuoha-2045182b4',
  github: 'https://github.com/Jesusboy33',
  orcid: 'https://orcid.org/0009-0008-5974-6743',
  cvUrl: `${import.meta.env.BASE_URL}Onuoha-Emmanuel-CV.pdf`,
}

export const PROJECTS: Project[] = [
  {
    id: 'luxlet-homes',
    title: 'Luxlet-Homes',
    shortTitle: 'Luxlet',
    subtitle: 'Real Estate Web / Application Project',
    categories: ['web'],
    categoryLabel: 'Web · Property',
    accent: '#b85c43',
    surface: '#f1e4da',
    summary: 'A considered digital showcase for property listings, built around clarity, responsive layouts and effortless browsing.',
    brief: 'Property platforms need to make listings and their details immediately understandable across screen sizes.',
    focus: 'User-facing property interface and front-end integration with backend data sources.',
    bullets: [
      'Developed a user-facing interface for showcasing property listings and related information.',
      'Focused on clean, responsive layouts and intuitive navigation for end users.',
      'Practiced integrating front-end views with backend data sources.',
    ],
    stack: ['Responsive interface', 'Property listings', 'Backend data integration', 'UI navigation'],
    rotation: -2.4,
    position: { left: '2%', top: '4%', width: '30.5%' },
    repoUrl: 'https://github.com/Jesusboy33/Luxlet-Homes',
    repoStatus: 'listed',
    repoNote: 'Repository URL listed on CV; currently private or unlisted publicly.',
  },
  {
    id: 'farming-dao',
    title: 'farming-dao',
    shortTitle: 'Farming DAO',
    subtitle: 'Decentralized Farming / Cooperative Concept',
    categories: ['systems'],
    categoryLabel: 'Systems · DAO',
    accent: '#6d744b',
    surface: '#e7e5d5',
    summary: 'A decentralized cooperative concept where smallholder farmers pool resources, access micro-loans and vote on shared equipment.',
    brief: 'Exploring how decentralized ownership and transparent contribution logic can support cooperative farming systems.',
    focus: 'Participant and contribution logic with secure data-flow and system-design thinking.',
    bullets: [
      'Explored combining software and decentralized concepts (DAO) for farming or cooperative systems.',
      'Implemented core logic for managing participants and contributions using backend or smart contract style thinking.',
      'Strengthened understanding of secure data flows and system design.',
    ],
    stack: ['Clarity', 'DAO mechanics', 'Cooperative logic', 'Secure data flows'],
    rotation: 1.8,
    position: { left: '34.8%', top: '0%', width: '30%' },
    repoUrl: 'https://github.com/Jesusboy33/farming-dao',
    repoStatus: 'public',
    repoNote: 'Public GitHub repository · primarily Clarity.',
  },
  {
    id: 'smart-student-ai',
    title: 'Smart-student-ai',
    shortTitle: 'Smart Student',
    subtitle: 'Student Productivity / AI Helper',
    categories: ['ai', 'systems'],
    categoryLabel: 'AI · Python',
    accent: '#7d4b68',
    surface: '#241426',
    summary: 'A prototype study companion using Python-based logic and APIs to assist students with learning-related tasks.',
    brief: 'Testing how simple AI workflows and backend integrations can reduce friction in everyday student study routines.',
    focus: 'Python logic, API integration and simple recommendation / response workflows.',
    bullets: [
      'Created a prototype tool to assist students with study-related tasks using AI or automated logic.',
      'Integrated Python-based logic and/or APIs to provide basic recommendations or answers.',
      'Improved skills in backend integration, API usage and simple AI workflows.',
    ],
    stack: ['Python', 'API integration', 'AI workflow prototype', 'Backend logic'],
    rotation: -1.6,
    position: { left: '67.2%', top: '5%', width: '30.2%' },
    repoUrl: 'https://github.com/Jesusboy33/Smart-student-ai',
    repoStatus: 'listed',
    repoNote: 'Repository URL listed on CV; currently private or unlisted publicly.',
  },
  {
    id: 'emmanuel-portfolio',
    title: 'Emmanuel-portfolio',
    shortTitle: 'Portfolio',
    subtitle: 'Personal Developer Portfolio',
    categories: ['web'],
    categoryLabel: 'Web · Identity',
    accent: '#751545',
    surface: '#ece6df',
    summary: 'An earlier personal portfolio exploring clear information architecture, responsive presentation and professional identity.',
    brief: 'Creating a central, easy-to-review destination for projects, skills and professional links.',
    focus: 'Responsive structure and clear recruiter-focused presentation.',
    bullets: [
      'Designed and implemented a personal portfolio website to present projects, skills and experience.',
      'Ensured responsiveness and clear structure to make it easy for recruiters to review work.',
      'Used it as a central point for professional identity and links to other projects.',
    ],
    stack: ['Responsive design', 'Information hierarchy', 'Personal identity', 'Web UI'],
    rotation: 2.2,
    position: { left: '4%', top: '51%', width: '30%' },
    repoUrl: 'https://github.com/Jesusboy33/Emmanuel-portfolio',
    repoStatus: 'listed',
    repoNote: 'Repository URL listed on CV; currently private or unlisted publicly.',
  },
  {
    id: 'marsh',
    title: 'Marsh',
    shortTitle: 'Marsh',
    subtitle: 'Company Project Repository',
    categories: ['web', 'systems'],
    categoryLabel: 'Production · Company',
    accent: '#a64f35',
    surface: '#f0ded3',
    summary: 'Business-aligned web features, UI changes and backend logic developed within a structured company repository.',
    brief: 'Delivering practical company software improvements while collaborating through disciplined version control.',
    focus: 'Feature delivery, interface refinement and backend logic for business requirements.',
    bullets: [
      'Contributed code aligned with Marsh Multi Global Integrate Service Limited’s business needs.',
      'Worked on features, UI changes or backend logic depending on project requirements.',
      'Followed structured version control practices with branches and commits.',
    ],
    stack: ['Web features', 'Backend logic', 'Git branches', 'Collaborative delivery'],
    rotation: -1.9,
    position: { left: '35.2%', top: '48%', width: '30.2%' },
    repoUrl: 'https://github.com/Jesusboy33/Marsh',
    repoStatus: 'listed',
    repoNote: 'Repository URL listed on CV; company repository may be private.',
  },
  {
    id: 'builderspool',
    title: 'BuildersPool',
    shortTitle: 'BuildersPool',
    subtitle: 'Community / Builders Platform',
    categories: ['web', 'systems'],
    categoryLabel: 'Platform · Community',
    accent: '#5f536d',
    surface: '#e8e3ec',
    summary: 'A platform concept for showcasing builders and their work, shaped through collaborative product development.',
    brief: 'Connecting developer profiles and project stories in one discoverable community space.',
    focus: 'UI components, project presentation, backend connectivity and collaborative GitHub workflows.',
    bullets: [
      'Helped develop a platform concept for showcasing builders/developers and their projects.',
      'Worked on UI components, data presentation or backend connectivity.',
      'Practiced collaborative workflows using GitHub issues and pull requests.',
    ],
    stack: ['UI components', 'Data presentation', 'Backend connectivity', 'GitHub PRs'],
    rotation: 2.5,
    position: { left: '67.5%', top: '53%', width: '29.5%' },
    repoUrl: 'https://github.com/Jesusboy33/BuildersPool',
    repoStatus: 'listed',
    repoNote: 'Repository URL listed on CV; currently private or unlisted publicly.',
  },
]

export const PUBLIC_REPOS = [
  {
    name: 'farming-dao',
    language: 'Clarity',
    description: 'DAO for smallholder farmers to pool resources, access micro-loans and vote on equipment purchases.',
    url: 'https://github.com/Jesusboy33/farming-dao',
  },
  {
    name: 'Lux-mundi-exeat-system',
    language: 'HTML',
    description: 'Public system repository on GitHub.',
    url: 'https://github.com/Jesusboy33/Lux-mundi-exeat-system',
  },
  {
    name: 'Exeat-lux-mundi',
    language: 'Repository',
    description: 'Lux-mundi demo repository.',
    url: 'https://github.com/Jesusboy33/Exeat-lux-mundi',
  },
  {
    name: 'Paddy',
    language: 'HTML',
    description: 'Public HTML project on GitHub.',
    url: 'https://github.com/Jesusboy33/Paddy',
  },
]

export const EXPERIENCE = [
  {
    role: 'Junior Developer',
    scope: 'Web / Backend / Android Support',
    company: 'Marsh Multi Global Integrate Service Limited',
    location: 'Nigeria',
    period: 'November 2023 — Present',
    start: '2023-11-01',
    summary: 'Building and maintaining the company’s digital presence while contributing across backend services and Android-related components.',
    bullets: [
      'Built and maintain the company website, working on both the front-end interface and supporting backend logic.',
      'Contribute across the stack, including web development, backend APIs and Android-related components as needed.',
      'Implement new features, fix bugs and improve user experience based on business requirements and feedback.',
      'Collaborate with team members using Git and GitHub for version control, code review and project management.',
    ],
    tags: ['Company website', 'Backend APIs', 'Android support', 'Git / GitHub'],
  },
  {
    role: 'Backend Developer',
    scope: 'Junior Level',
    company: 'Skeenfon Communication Ltd',
    location: 'Nigeria',
    period: 'October 2023 — Present',
    start: '2023-10-01',
    summary: 'Designing and maintaining backend services, RESTful APIs and database connections that keep applications communicating reliably.',
    bullets: [
      'Develop and maintain backend services to support company web and mobile applications.',
      'Design and implement RESTful APIs, integrating with databases using SQL and fundamental data modeling principles.',
      'Participate in debugging, performance tuning and reliability improvements of backend components.',
      'Work closely with front-end or mobile developers to ensure smooth integration and consistent data flow.',
    ],
    tags: ['REST APIs', 'SQL databases', 'Service reliability', 'Data flow'],
  },
]

export type RoleInfo = {
  key: RoleKey
  label: string
  shortLabel: string
  note: string
}

export const OPEN_ROLES: RoleInfo[] = [
  { key: 'ros', label: 'ROS Programmer (Junior)', shortLabel: 'ROS / Robotics', note: 'Python programming and Linux environments applied toward robotics, an active personal interest.' },
  { key: 'android', label: 'Android Developer', shortLabel: 'Android', note: 'Android Studio workflow, Android-related support at Marsh, and foundational Kotlin / cross-platform concepts.' },
  { key: 'web', label: 'Web Developer', shortLabel: 'Web', note: 'Production company website experience with JavaScript, HTML5, CSS3 and responsive design.' },
  { key: 'backend', label: 'Backend Developer', shortLabel: 'Backend', note: 'Concurrent backend role experience building REST APIs, integrating SQL databases and improving reliability.' },
  { key: 'python', label: 'Python Developer', shortLabel: 'Python', note: 'Python listed as a core proficiency, supported by introductory data libraries and AI workflow projects.' },
  { key: 'junior', label: 'Junior Software Engineer', shortLabel: 'General Junior', note: 'A versatile software engineering foundation spanning interfaces, services, databases and collaborative delivery.' },
]

export interface SkillNode {
  id: string
  name: string
  shortName: string
  ring: 0 | 1 | 2
  angle: number
  levelLabel: string
  detail: string
  roles: RoleKey[]
}

export const SKILLS: SkillNode[] = [
  { id: 'python', name: 'Python', shortName: 'Python', ring: 0, angle: -90, levelLabel: 'Core proficiency', detail: 'Listed as a proficient programming language on the CV, used across AI workflow prototypes and data libraries.', roles: ['python', 'ros', 'backend', 'junior'] },
  { id: 'javascript', name: 'JavaScript', shortName: 'JavaScript', ring: 0, angle: 30, levelLabel: 'Core proficiency', detail: 'Core language for interactive web interfaces and modern JavaScript-based backend development.', roles: ['web', 'android', 'junior'] },
  { id: 'sql', name: 'SQL', shortName: 'SQL', ring: 0, angle: 150, levelLabel: 'Core proficiency', detail: 'Used for relational database integration, queries and backend data flow in company systems.', roles: ['backend', 'python', 'junior'] },
  { id: 'htmlcss', name: 'HTML5 & CSS3', shortName: 'HTML / CSS', ring: 1, angle: -90, levelLabel: 'Applied web skill', detail: 'Hands-on use building responsive user-facing interfaces, including the Marsh company website.', roles: ['web', 'junior'] },
  { id: 'rest', name: 'REST APIs', shortName: 'REST APIs', ring: 1, angle: -30, levelLabel: 'Applied backend skill', detail: 'Design and implementation of RESTful API concepts at Skeenfon, integrated with SQL databases.', roles: ['backend', 'web', 'python', 'junior'] },
  { id: 'node', name: 'Node.js with Express', shortName: 'Node / Express', ring: 1, angle: 30, levelLabel: 'Junior level', detail: 'Backend service development with Node.js and Express at a junior production level.', roles: ['backend', 'web', 'junior'] },
  { id: 'git', name: 'Git & GitHub', shortName: 'Git / GitHub', ring: 1, angle: 90, levelLabel: 'Daily collaboration practice', detail: 'Version control, branches, commits, code review, issues and pull request workflows.', roles: ['ros', 'android', 'web', 'backend', 'python', 'junior'] },
  { id: 'linux', name: 'Linux Environment', shortName: 'Linux', ring: 1, angle: 150, levelLabel: 'Development environment', detail: 'Comfortable working in Linux-based development environments—directly relevant to robotics and server workflows.', roles: ['ros', 'backend', 'python'] },
  { id: 'androidstudio', name: 'Android Studio & VS Code', shortName: 'Dev tools', ring: 1, angle: 210, levelLabel: 'Working toolset', detail: 'Primary development environments, alongside Android-related component support at Marsh.', roles: ['android', 'web', 'backend'] },
  { id: 'react', name: 'React', shortName: 'React', ring: 2, angle: -90, levelLabel: 'Basic / foundational understanding', detail: 'Basic understanding of front-end frameworks such as React, building on JavaScript and UI fundamentals.', roles: ['web'] },
  { id: 'django', name: 'Django & Flask', shortName: 'Django / Flask', ring: 2, angle: -50, levelLabel: 'Introductory exposure', detail: 'Introductory exposure to Python web frameworks alongside stronger SQL and REST API fundamentals.', roles: ['python', 'backend'] },
  { id: 'java', name: 'Java', shortName: 'Java', ring: 2, angle: -10, levelLabel: 'Basic knowledge', detail: 'Basic programming language knowledge, providing an additional foundation for software engineering.', roles: ['android', 'junior'] },
  { id: 'csharp', name: 'C#', shortName: 'C#', ring: 2, angle: 30, levelLabel: 'Basic knowledge', detail: 'Basic programming language knowledge noted in the CV skill set.', roles: ['junior'] },
  { id: 'kotlin', name: 'Kotlin for Android', shortName: 'Kotlin', ring: 2, angle: 70, levelLabel: 'Basic understanding', detail: 'Basic understanding of native Android development concepts with Kotlin.', roles: ['android'] },
  { id: 'swift', name: 'Swift for iOS', shortName: 'Swift', ring: 2, angle: 110, levelLabel: 'Basic understanding', detail: 'Basic awareness of native iOS development concepts using Swift.', roles: ['android'] },
  { id: 'crossplatform', name: 'Flutter & React Native', shortName: 'Flutter / RN', ring: 2, angle: 150, levelLabel: 'Foundational exposure', detail: 'Concepts of cross-platform mobile development explored alongside Android support work.', roles: ['android'] },
  { id: 'data', name: 'Pandas & NumPy', shortName: 'Pandas / NumPy', ring: 2, angle: 190, levelLabel: 'Introductory level', detail: 'Introductory Python data libraries supporting data manipulation and numerical exploration.', roles: ['python', 'ros'] },
  { id: 'ml', name: 'Scikit-learn', shortName: 'Scikit-learn', ring: 2, angle: 230, levelLabel: 'Basic familiarity', detail: 'Basic familiarity with machine learning workflows using Scikit-learn, reinforced by the Smart-student-ai prototype.', roles: ['python', 'ros'] },
]

export const HERO_ROLES = ['Backend systems', 'Full-stack web', 'Python engineering', 'Android support', 'Thoughtful interfaces']
