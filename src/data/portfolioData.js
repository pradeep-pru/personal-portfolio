/** Portfolio content. Keep claims aligned with verified project and event details. */

export const personalInfo = {
  initials: 'PR',
  name: 'Pradeep R',
  role: 'Aspiring AI Engineer',
  headlineSummary:
    'Information Technology undergraduate exploring AI/ML through hands-on prototypes, hackathons, and practical problem solving.',
  email: 'pradeepraganathan26@gmail.com',
  phone: '+91 94827 61530',
  phoneHref: 'tel:+919482761530',
  resumeUrl: '/resume.pdf',
};

export const aboutContent = {
  summary:
    'I am Pradeep R, an Information Technology undergraduate at V.S.B. College of Engineering Technical Campus. Hackathons have given me opportunities to turn ideas into prototypes and collaborate on real-world problem statements.',
  focus:
    'My current focus is building a strong foundation in Python, Java, data workflows, and machine learning. I enjoy exploring how thoughtful software and AI prototypes can support people facing complex challenges.',
};

export const educationList = [
  {
    degree: 'B.Tech Information Technology',
    institution: 'V.S.B. College of Engineering Technical Campus',
    expectedGraduation: 'Expected Graduation: 2029',
    status: 'Undergraduate',
  },
];

export const skillCategories = [
  { title: 'Programming Languages', items: ['Python', 'Java'] },
  { title: 'Libraries & Frameworks', items: ['Streamlit', 'Pandas', 'NumPy', 'Scikit-learn'] },
  { title: 'Developer Tools', items: ['Git', 'VS Code'] },
];

export const novaMind = {
  title: 'NOVA MIND – Landslide Prediction & Risk Monitoring Prototype',
  eyebrow: 'Primary technical project',
  status: 'Prototype',
  overview:
    'NOVA MIND explores how a digital prototype could help assess landslide risk and make risk information easier to monitor. Developed in connection with Smart India Hackathon participation under problem statement SIH26001, the project centers on a landslide prediction model and its potential use in risk awareness.',
  importance:
    'Landslides can threaten lives, infrastructure, and access to essential services. Earlier risk signals and clearer monitoring tools can help communities and response teams prepare; this prototype investigates one way technology may support that work.',
  geography:
    'The project scope considers northern and western areas. Exact target locations and geographic coverage are to be confirmed from the project materials.',
  approach:
    'The prototype is intended to connect relevant inputs to a landslide risk estimate and present the result for monitoring. The specific input variables, data sources, model choice, and validation method are to be confirmed; no accuracy or performance figures are claimed.',
  implementation:
    'A hackathon-stage prototype built to explore the problem and communicate a possible technical workflow. It is not presented as a deployed or operational early-warning system.',
  technologies: [],
  contribution:
    'Individual responsibilities within the team are to be confirmed. The project was developed collaboratively; team roles and ownership can be added once verified.',
  applications:
    'With further validation, a system in this problem space could help organize risk information for community awareness, local planning, and response preparation. These are potential applications, not current deployments.',
  nextSteps: [
    'Confirm the target regions, data sources, and model methodology',
    'Document evaluation and limitations using verified results',
    'Improve prototype usability and test with relevant stakeholders',
  ],
};

export const hackathonAchievements = [
  {
    id: 'vsb-hackathon',
    title: 'Third Prize',
    event: 'V.S.B. College Hackathon',
    badge: 'Award',
    description:
      'Secured Third Prize in a competitive hackathon, a strong result recognizing project work and problem-solving.',
    prominent: true,
  },
  {
    id: 'adobe-university-hackathon',
    title: 'Cleared Two Rounds',
    event: 'Adobe University Hackathon 2026',
    badge: 'Two rounds cleared',
    description:
      'Participated with a three-member team and developed an EduAgent AI prototype using Google Gemini. Successfully cleared two rounds.',
  },
  {
    id: 'tvs-credit-hackathon',
    title: 'Cleared Round 1',
    event: 'TVS Credit Hackathon',
    badge: 'Participation certificate',
    description:
      'Advanced through Round 1 and received a participation certificate, marking a competitive selection milestone.',
  },
  {
    id: 'smart-india-hackathon',
    title: 'Participant',
    event: 'Smart India Hackathon (SIH)',
    badge: 'Problem statement SIH26001',
    description:
      'Participated with NOVA MIND, a landslide prediction and risk monitoring prototype focused on exploring a technical response to the stated problem.',
  },
];

export const projectsList = [
  {
    id: 'nova-mind',
    title: novaMind.title,
    description: novaMind.overview,
    tags: novaMind.technologies,
    githubUrl: '',
    liveUrl: '',
  },
];

export const achievementsList = [];

export const socialLinks = {
  github: '',
  linkedin: '',
};
