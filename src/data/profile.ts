export const profile = {
  name: 'Sudeep K P',
  osName: 'SudeepOS',
  location: 'Bengaluru, India',
  availability: 'Available · Bengaluru',
  badge: 'Immediate Joiner',
  email: 'sudeepkp7019@gmail.com',
  github: 'https://github.com/Sudeep7019',
  linkedin: 'https://linkedin.com/in/sudeep-k-p-a3960a28a',
  headline: 'Associate Cloud Engineer',
  targetRoles: [
    'Cloud Engineer',
    'DevOps / SRE',
    'Backend Developer',
    'UI / Frontend & Software Engineer (SDE)',
  ],
  summary:
    'Associate Cloud Engineer experienced in operating production OpenStack cloud infrastructure and an NVIDIA H100 HGX GPU fleet on HPE servers. Hands-on with PRE/SRE operations, Nova and Cinder troubleshooting, VM migration, GPU node health operations, Kubernetes node setup (RKE2, KKS), Docker, Ceph block storage, AWS fundamentals, and Linux. Also builds full-stack and UI tools in TypeScript, Node.js, and Python.',
  experience: {
    company: 'Krutrim SI Designs (Ola Krutrim)',
    title: 'Associate Cloud Engineer',
    period: 'Mar 2026 – Dec 2026',
    location: 'Bengaluru, India',
    tags: [
      'OpenStack',
      'GPU Fleet',
      'Kubernetes',
      'Docker',
      'Ceph',
      'Incident Ops',
      'Observability',
      'Cloud Console UI',
    ],
    bullets: [
      'Troubleshot OpenStack Nova issues for Krutrim Cloud customers, diagnosing VM boot/spawn failures, VM migrations, and instance lifecycle issues via OpenStack CLI and logs.',
      'Resolved Cinder volume create, attach, and detach failures across compute, storage, and Ceph layers.',
      'Operated the NVIDIA H100 HGX GPU fleet on HPE servers, running health, driver, and firmware checks with nvidia-smi.',
      'Triaged GPU hardware faults and coordinated with vendors on diagnostics and replacement until nodes returned to service.',
      'Set up and managed Kubernetes nodes and clusters (RKE2, KKS managed clusters) along with Docker container environments and Ceph block storage.',
      'Owned production incident triage (Jira/KCIM) end to end: root cause analysis, escalation, and SLA-driven resolution.',
      'Built UI improvements for the Krutrim Cloud Console to streamline customer cloud workflows, and designed alerting/monitoring with Slack and Grafana.',
    ],
  },
  projects: [
    {
      id: 'deepu',
      name: 'Deepu-Assistant (Jarvis)',
      stack: [
        'Python',
        'FastAPI',
        'WebSockets',
        'openWakeWord',
        'faster-whisper',
        'Expo (React Native)',
        'TypeScript',
      ],
      categories: ['AI & Voice'] as const,
      description:
        'Personal Alexa-style voice assistant connecting a macOS laptop agent with an Android & iOS companion app. Includes wake-word detection, local speech-to-text, OpenAI-compatible LLM tool calling, rolling conversation memory, and a whitelisted confirmation flow for system actions.',
      highlights: [
        'Wake-word detection with openWakeWord',
        'Local speech-to-text via faster-whisper',
        'OpenAI-compatible LLM tool calling',
        'Rolling conversation memory',
        'Whitelisted confirmation flow for system actions',
        'macOS agent + Android & iOS companion (Expo)',
      ],
    },
    {
      id: 'alert-forwarder',
      name: 'Slack Critical Alert Forwarder',
      stack: [
        'Node.js',
        'TypeScript',
        'Slack API (Socket Mode)',
        'Google Chat API',
        'Grafana',
      ],
      categories: ['Cloud & SRE', 'Full-Stack / Web'] as const,
      description:
        'Real-time Slack Socket Mode bot that detects critical production alerts and automatically forwards them to Google Chat. Includes a web-based Alert Forwarder Console to manage alert routing, runbooks, and daily alert counters.',
      highlights: [
        'Slack Socket Mode for real-time alert intake',
        'Automatic forward of critical alerts to Google Chat',
        'Web console for routing and runbooks',
        'Daily alert counters for ops visibility',
        'Built with Node.js and TypeScript',
      ],
    },
    {
      id: 'house-rental',
      name: 'House Rental Finder',
      stack: ['HTML', 'CSS', 'JavaScript'],
      categories: ['Full-Stack / Web'] as const,
      repo: 'https://github.com/Sudeep7019/House-Rental-Finder',
      description:
        'Web application to simplify searching, filtering, listing, and managing rental properties by price and location.',
      highlights: [
        'Search and filter rental listings',
        'Price and location based discovery',
        'Listing and management workflows',
        'Built with HTML, CSS, and JavaScript',
      ],
    },
    {
      id: 'hospital',
      name: 'Hospital Frontend',
      stack: ['TypeScript', 'Web UI'],
      categories: ['Full-Stack / Web'] as const,
      repo: 'https://github.com/Sudeep7019/Hospital-Frontend',
      description:
        'Frontend web application built in TypeScript for hospital workflows.',
      highlights: [
        'TypeScript-first frontend',
        'Hospital workflow UI surfaces',
        'Structured for web deployment',
      ],
    },
    {
      id: 'multimedia',
      name: 'Scalable Multimedia Storage Architecture',
      stack: ['AWS', 'Cloud Storage', 'System Design'],
      categories: ['Cloud & SRE'] as const,
      description:
        'Cloud storage architecture designed on AWS concepts for large-scale multimedia volumes, focused on scalability and durability.',
      highlights: [
        'AWS-oriented storage architecture',
        'Designed for large multimedia volumes',
        'Emphasis on scalability and durability',
        'System design focused deliverable',
      ],
    },
  ],
  skillGroups: [
    {
      id: 'cloud',
      label: 'Cloud & AWS',
      items: [
        'OpenStack (Nova, Cinder, OpenStack CLI)',
        'VM Migration',
        'AWS (EC2, S3, IAM, VPC, CloudWatch, Load Balancers)',
      ],
    },
    {
      id: 'gpu',
      label: 'GPU Infrastructure',
      items: [
        'NVIDIA H100 HGX',
        'HPE Servers',
        'nvidia-smi',
        'Driver & Firmware Checks',
        'Node Health Monitoring',
      ],
    },
    {
      id: 'containers',
      label: 'Containers & Storage',
      items: [
        'Kubernetes (RKE2, KKS Managed Clusters, Node Setup)',
        'Docker',
        'Ceph',
        'Block Storage',
        'Volume Lifecycle',
      ],
    },
    {
      id: 'sre',
      label: 'SRE & Operations',
      items: [
        'PRE/SRE',
        'Incident Triage',
        'Root Cause Analysis (RCA)',
        'L2/L3 Escalation',
        'SLA Management',
        'Jira',
        'Grafana',
        'Slack Alerting',
      ],
    },
    {
      id: 'programming',
      label: 'Programming & Web',
      items: [
        'Python',
        'TypeScript',
        'JavaScript',
        'Node.js',
        'C#',
        'ASP.NET Web API',
        'Java',
        'HTML/CSS',
        'SQL',
        'PHP',
      ],
    },
    {
      id: 'platforms',
      label: 'Testing & Platforms',
      items: [
        'Linux (Ubuntu)',
        'Shell Troubleshooting',
        'PyTest',
        'Selenium',
        'Postman',
        'REST Assured',
        'Pandas',
        'NumPy',
        'Agile/Scrum',
      ],
    },
  ],
  education: {
    school: 'Navkis College of Engineering',
    place: 'Hassan, Karnataka',
    degree: 'B.E. in Computer Science and Engineering',
    cgpa: '9.12 / 10',
  },
} as const

export type ProjectCategory =
  | 'All'
  | 'AI & Voice'
  | 'Cloud & SRE'
  | 'Full-Stack / Web'

export const projectFilters: ProjectCategory[] = [
  'All',
  'AI & Voice',
  'Cloud & SRE',
  'Full-Stack / Web',
]

export type Project = (typeof profile.projects)[number]
