export interface ProjectItem {
  id: string;
  title: string;
  period: string;
  roleType: string;
  category: 'AI & ML' | 'Computer Vision' | 'Voice & NLP';
  summary: string;
  highlights: string[];
  technologies: string[];
  githubUrl: string;
  /** Optional: Add a live URL to automatically render the Live Demo button */
  liveDemoUrl?: string;
  visualType: 'voice' | 'vision' | 'neural';
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialType: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  affiliation?: string;
  location: string;
  period: string;
  grade?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  category: 'Programming & Web' | 'AI & Data' | 'Cloud & DevOps' | 'Security & Tools';
  items: string[];
}

export const portfolioData = {
  personal: {
    name: 'Anil Kumar Yadav',
    shortName: 'Anil Yadav',
    location: 'Kanpur, Uttar Pradesh, India',
    email: 'ay5062416@gmail.com',
    phone: '+91 8726455026',
    phoneHref: 'tel:+918726455026',
    github: 'https://github.com/Anilyadav8726',
    linkedin: 'https://www.linkedin.com/in/anil-yadav-0308ba253/',
    resumePdfUrl: '/assets/aistudio/ANIL_KUMAR_YADAV_Updated_Resumebkp_33a587fc.pdf',
    resumeDownloadName: 'Anil_Kumar_Yadav_Resume.pdf',
    roles: [
      'AI/ML Enthusiast',
      'Python Developer',
      'Aspiring Software Engineer',
    ],
    tagline: 'AI/ML Enthusiast | Python Developer | Aspiring Software Engineer',
    intro:
      "I'm a B.Tech Computer Science and Engineering (AI & ML) student with a solid foundation in programming, data structures, machine learning, and software development. I enjoy solving real-world problems using Python, data analytics, computer vision, and emerging AI technologies.",
  },

  heroMetrics: [
    { label: 'Degree Program', value: 'B.Tech CSE (AI & ML)' },
    { label: 'Graduation Timeline', value: '2022 – 2026' },
    { label: 'Academic Standing', value: '7.0 CGPA (AKTU)' },
    { label: 'Credentials', value: 'Tata iQ & Google' },
  ],

  about: {
    paragraphs: [
      'Motivated and detail-oriented Computer Science and Engineering undergraduate specializing in Artificial Intelligence and Machine Learning at Maharana Institute of Professional Studies (AKTU), Kanpur. I focus on combining strong software engineering fundamentals with practical machine learning and data analytics.',
      'From building real-time computer vision models with OpenCV and CNNs to developing voice assistants and GenAI-powered data cleaning workflows, I enjoy turning messy real-world problems into reliable software systems. Beyond AI and backend engineering with Python, Django, and FastAPI, I am keenly interested in cybersecurity, threat detection, and anomaly detection.',
    ],
    highlights: [
      'B.Tech in Computer Science & Engineering (Artificial Intelligence & Machine Learning)',
      'Hands-on Python development across Machine Learning, NLP, and Computer Vision',
      'Data Analytics, Exploratory Data Analysis (EDA), and GenAI-assisted anomaly detection',
      'Backend & Cloud foundations with Django, Flask, FastAPI, SQL, Docker, and AWS',
      'Interest in Cybersecurity, Threat Detection, and Python Automation',
    ],
    languages: ['English', 'Hindi'],
    interests: ['Cricket', 'Logical & Puzzle Solving'],
    softSkills: [
      'Analytical Thinking',
      'Teamwork',
      'Active Listening',
      'Communication',
      'Adaptability',
      'Reliability',
    ],
  },

  skillGroups: [
    {
      id: 'programming',
      title: 'Programming Languages',
      category: 'Programming & Web',
      items: ['Python', 'Java', 'C++', 'JavaScript', 'SQL'],
    },
    {
      id: 'frameworks',
      title: 'Frameworks & Libraries',
      category: 'Programming & Web',
      items: ['Django', 'Flask', 'FastAPI', 'React.js', 'Pandas', 'NumPy', 'HTML5', 'CSS3', 'Bootstrap'],
    },
    {
      id: 'aiml',
      title: 'AI, ML & Data Analytics',
      category: 'AI & Data',
      items: [
        'Machine Learning',
        'Artificial Intelligence',
        'Generative AI',
        'NLP',
        'Exploratory Data Analysis (EDA)',
        'Data Cleaning',
        'Data Analysis',
        'Image Generation',
        'AI Tools',
      ],
    },
    {
      id: 'databases',
      title: 'Databases & Data Systems',
      category: 'AI & Data',
      items: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite', 'JSON'],
    },
    {
      id: 'cloud',
      title: 'Cloud, DevOps & Engineering',
      category: 'Cloud & DevOps',
      items: [
        'AWS (EC2, S3, Lambda)',
        'Docker',
        'Git & GitHub',
        'CI/CD',
        'NGINX',
        'Apache',
        'REST APIs',
        'Data Structures & Algorithms',
        'OOP & SDLC',
      ],
    },
    {
      id: 'security-tools',
      title: 'Security Interests & Developer Tools',
      category: 'Security & Tools',
      items: [
        'Cybersecurity',
        'Threat Detection',
        'Anomaly Detection',
        'Python Automation',
        'VS Code',
        'Jupyter Notebook',
        'Postman',
        'Linux',
        'Cursor AI',
        'Claude Code',
        'OpenCode',
      ],
    },
  ] satisfies SkillGroup[],

  projects: [
    {
      id: 'personal-voice-assistant',
      title: 'Personal Voice Assistant',
      period: '11/2024 – 12/2024',
      roleType: 'Team Project',
      category: 'Voice & NLP',
      summary:
        'A Python-powered voice assistant engineered with a team to interpret spoken commands, process natural language queries, and respond via speech synthesis and API integrations.',
      highlights: [
        'Collaborated with a team to develop a personal voice assistant using Python.',
        'Designed and implemented voice recognition and natural language processing features.',
        'Integrated external APIs with offline text-to-speech playback via Pyttsx3.',
      ],
      technologies: ['Python', 'Pyttsx3', 'Speech Recognition', 'NLP', 'API Integration'],
      githubUrl: 'https://github.com/Anilyadav8726',
      visualType: 'voice',
    },
    {
      id: 'women-safety-analytics',
      title: 'Women Safety Camera Analytics & Gender Classification',
      period: '2024 – 2025',
      roleType: 'Team Project',
      category: 'Computer Vision',
      summary:
        'A computer vision safety monitoring pipeline that analyzes live camera feeds to count and classify male and female presence and trigger real-time alerts.',
      highlights: [
        'Developed an analytics system for women safety by detecting the number of males and females through camera feeds.',
        'Utilized machine learning algorithms to accurately detect and classify genders.',
        'Integrated the system with real-time monitoring and alert mechanisms.',
      ],
      technologies: ['Python', 'OpenCV', 'Machine Learning', 'Real-Time Monitoring'],
      githubUrl: 'https://github.com/Anilyadav8726',
      visualType: 'vision',
    },
    {
      id: 'gender-detection-cnn',
      title: 'Gender Detection using Face (CNN & OpenCV)',
      period: '01/2025',
      roleType: 'ML Research Project',
      category: 'AI & ML',
      summary:
        'A facial-feature gender classification model built in Python combining OpenCV preprocessing and Convolutional Neural Networks with reinforcement-guided training.',
      highlights: [
        'Developed a machine learning model in Python for gender detection using facial features with OpenCV and CNN.',
        'Applied reinforcement learning techniques to train the model and improve classification accuracy.',
      ],
      technologies: ['Python', 'OpenCV', 'CNN', 'Machine Learning', 'Reinforcement Learning'],
      githubUrl: 'https://github.com/Anilyadav8726',
      visualType: 'neural',
    },
  ] as ProjectItem[],

  certifications: [
    {
      id: 'tata-iq-forage',
      title: 'GenAI Powered Data Analytics Job Simulation',
      issuer: 'Tata iQ (Forage)',
      date: 'July 2025',
      credentialType: 'Job Simulation',
      highlights: [
        'Performed exploratory data analysis (EDA), data cleaning, and delinquency risk analysis using Generative AI tools.',
        'Applied GenAI techniques to automate data exploration, detect anomalies, and develop data imputation strategies for real-world analytics scenarios.',
      ],
    },
    {
      id: 'google-image-captioning',
      title: 'Create Image Captioning Model (Encoder-Decoder Architecture)',
      issuer: 'Google',
      date: 'January 2025',
      credentialType: 'Machine Learning Certification',
      highlights: [
        'Learned the fundamentals of encoder-decoder architecture and model training and deployment.',
        'Explored sequence-to-sequence applications, including machine translation, text summarization, and question answering.',
      ],
    },
    {
      id: 'google-encoder-decoder',
      title: 'Encoder-Decoder Architecture',
      issuer: 'Google',
      date: 'November 2024',
      credentialType: 'Deep Learning Certification',
      highlights: [
        'Explored how to create an image captioning model using deep learning.',
        'Studied core encoder and decoder components and model training and evaluation workflows.',
      ],
    },
  ] satisfies CertificationItem[],

  education: [
    {
      id: 'btech-aktu',
      degree: 'Bachelor of Technology (B.Tech)',
      field: 'Computer Science in Artificial Intelligence and Machine Learning',
      institution: 'Maharana Institute of Professional Studies',
      affiliation: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU)',
      location: 'Kanpur, Uttar Pradesh',
      period: '09/2022 – 2026',
      grade: 'CGPA: 7.0',
    },
    {
      id: 'intermediate-up',
      degree: 'Intermediate (Class XII)',
      field: 'Science Stream',
      institution: 'Harishchandra Intermediate Inter-College, Azampur',
      affiliation: 'UP Board',
      location: 'Azamgarh, Uttar Pradesh',
      period: '04/2020 – 05/2022',
    },
  ] satisfies EducationItem[],
};
