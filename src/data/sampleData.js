export const SECTION_ORDER = [
  { key: 'personal', label: 'Personal Details' },
  { key: 'social', label: 'Social & Links' },
  { key: 'summary', label: 'Professional Summary' },
  { key: 'experience', label: 'Work Experience' },
  { key: 'education', label: 'Education' },
  { key: 'projects', label: 'Projects' },
  { key: 'skills', label: 'Skills & Languages' },
  { key: 'certifications', label: 'Certifications' },
];

export function createEmptyResume() {
  return {
    resumeName: 'Untitled Resume',
    personal: {
      fullName: '',
      jobTitle: '',
      email: '',
      phone: '',
      location: '',
      website: '',
    },
    socialLinks: [],
    summary: '',
    experience: [],
    education: [],
    projects: [],
    skills: {
      technical: [],
      soft: [],
      languages: [],
    },
    certifications: [],
    settings: {
      template: 'classic-ats',
      paperSize: 'a4',
      fontScale: 'standard',
    },
  };
}

export function createSampleResume() {
  return {
    resumeName: 'Pramod Suthar — Software Engineer Resume',
    personal: {
      fullName: 'Pramod Suthar',
      jobTitle: 'Senior Software Engineer',
      email: 'pramod@suthar.in',
      phone: '+91 98450 12345',
      location: 'Bengaluru, Karnataka',
      website: 'https://pramodsuthar.dev',
    },
    socialLinks: [
      {
        id: 'soc-1',
        platform: 'LinkedIn',
        label: 'LinkedIn',
        url: 'https://linkedin.com/in/sutharpramod',
      },
      {
        id: 'soc-2',
        platform: 'GitHub',
        label: 'GitHub',
        url: 'https://github.com/sutharpramod',
      },
    ],
    summary:
      'Results-driven Full-Stack Engineer with 5+ years of experience building scalable fintech and SaaS web platforms. Proficient in TypeScript, React, Node.js, and cloud-native microservices, reducing API p95 latency by 40% while mentoring junior engineers.',
    experience: [
      {
        id: 'exp-1',
        company: 'FinEdge Technologies Pvt. Ltd.',
        role: 'Senior Software Engineer',
        location: 'Bengaluru, KA',
        startDate: 'Apr 2022',
        endDate: 'Present',
        current: true,
        bullets: [
          'Architected a UPI and merchant settlement dashboard processing 1.2M+ daily transactions with 99.98% availability.',
          'Led frontend migration to modular TypeScript and React components, cutting initial bundle size by 36%.',
          'Mentored 5 junior developers through code reviews and automated Playwright end-to-end test suites.',
        ],
      },
      {
        id: 'exp-2',
        company: 'CloudAxis Solutions India',
        role: 'Software Engineer',
        location: 'Pune, MH',
        startDate: 'Jul 2019',
        endDate: 'Mar 2022',
        current: false,
        bullets: [
          'Developed REST and GraphQL microservices in Node.js and PostgreSQL supporting 250K+ active enterprise users.',
          'Implemented Redis caching and query indexing improvements that lowered database CPU utilization by 32%.',
        ],
      },
    ],
    education: [
      {
        id: 'edu-1',
        institution: 'National Institute of Technology Karnataka (NIT Surathkal)',
        degree: 'B.Tech',
        field: 'Computer Science & Engineering',
        location: 'Mangaluru, KA',
        startDate: '2015',
        endDate: '2019',
        gpa: '8.92 / 10 CGPA',
        highlights: 'First Class with Distinction · Technical Lead, ACM Student Chapter',
      },
    ],
    projects: [
      {
        id: 'proj-1',
        name: 'PayPulse Reconciliation Engine',
        role: 'Lead Developer',
        techStack: 'TypeScript, Node.js, PostgreSQL, Docker',
        link: 'https://github.com/aaravsharma/paypulse',
        date: '2024',
        description:
          'Automated GST and payment-gateway ledger reconciliation utility built for Indian SMBs and accounting teams.',
        highlights: [
          'Processes 100K+ CSV/JSON settlement rows under 4 seconds with deterministic audit logs.',
        ],
      },
    ],
    skills: {
      technical: [
        'TypeScript',
        'JavaScript (ES6+)',
        'React',
        'Node.js',
        'PostgreSQL',
        'Redis',
        'Tailwind CSS',
        'Docker',
        'AWS',
      ],
      soft: [
        'System Design',
        'Technical Mentorship',
        'Agile Delivery',
        'Problem Solving',
      ],
      languages: [
        { id: 'lang-1', name: 'English', proficiency: 'Fluent' },
        { id: 'lang-2', name: 'Hindi', proficiency: 'Native' },
        { id: 'lang-3', name: 'Kannada', proficiency: 'Conversational' },
      ],
    },
    certifications: [
      {
        id: 'cert-1',
        name: 'AWS Certified Developer — Associate',
        issuer: 'Amazon Web Services',
        date: '2023',
        credentialId: 'AWS-DVA-74129',
        url: 'https://aws.amazon.com/certification/',
      },
    ],
    settings: {
      template: 'classic-ats',
      paperSize: 'a4',
      fontScale: 'standard',
    },
  };
}
