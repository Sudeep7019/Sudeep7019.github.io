export const profile = {
  name: 'Sudeep K P',
  location: 'Bengaluru, India',
  availability:
    'Open to onsite/hybrid/remote roles across India · Immediate Joiner',
  badge: 'Available Immediately',
  email: 'sudeepkp7019@gmail.com',
  github: 'https://github.com/Sudeep7019',
  linkedin: 'https://linkedin.com/in/sudeep-k-p-a3960a28a',
  targetRoles: [
    'Cloud Engineer',
    'DevOps / SRE',
    'Backend Developer',
    'UI / Frontend & Software Engineer (SDE)',
  ],
  summary:
    'Associate Cloud Engineer experienced in supporting production OpenStack cloud infrastructure and an NVIDIA H100 HGX GPU fleet on HPE servers. Hands-on with PRE/SRE operations, Nova and Cinder troubleshooting, VM migration, GPU node health operations, Kubernetes node setup (RKE2, KKS), Docker, Ceph block storage, AWS fundamentals, and Linux. Also builds full-stack and UI tools in TypeScript, Node.js, and Python.',
  experience: [
    {
      company: 'Krutrim SI Designs (Ola Krutrim)',
      title: 'Associate Cloud Engineer, Krutrim Cloud Support',
      period: 'Oct 2026 – Dec 2026',
      location: 'Bengaluru, India',
      bullets: [
        'Troubleshot OpenStack Nova issues for Krutrim Cloud customers, diagnosing VM boot/spawn failures, VM migrations, and instance lifecycle issues via OpenStack CLI and logs.',
        'Resolved Cinder volume create, attach, and detach failures across compute, storage, and Ceph layers.',
        'Operated the NVIDIA H100 HGX GPU fleet on HPE servers, running health, driver, and firmware checks with nvidia-smi.',
        'Triaged GPU hardware faults and coordinated with vendors on diagnostics and replacement until nodes returned to service.',
        'Owned L1 support and incident tickets (Jira/KCIM) end to end: triage, root cause analysis, L2/L3 escalation, and SLA-driven customer communication.',
        'Built UI improvements for the Krutrim Cloud Console and designed alerting/monitoring workflows integrating Slack and Grafana.',
      ],
    },
    {
      company: 'Krutrim SI Designs (Ola Krutrim)',
      title: 'Associate Developer Intern',
      period: 'Mar 2026 – Sep 2026',
      location: 'India',
      bullets: [
        'Administered OpenStack infrastructure (compute, storage, networking) supporting production cloud workloads.',
        'Set up and managed Kubernetes nodes and clusters (RKE2, KKS managed clusters) along with Docker container environments.',
        'Configured and maintained load balancers for high availability and reliable traffic distribution.',
        'Diagnosed incidents across Ceph block storage, compute, and networking layers, documenting root cause analyses.',
      ],
    },
  ],
  projects: [
    {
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
      categories: ['Full-stack', 'Systems'],
      description:
        'Personal Alexa-style voice assistant connecting a macOS laptop agent with an Android & iOS companion app. Supports wake-word detection, local speech-to-text, OpenAI-compatible LLM tool calling, rolling conversation memory, and a whitelisted confirmation flow for system actions.',
    },
    {
      name: 'Slack Critical Alert Forwarder',
      stack: [
        'Node.js',
        'TypeScript',
        'Slack API (Socket Mode)',
        'Google Chat API',
        'Grafana',
      ],
      categories: ['SRE', 'Full-stack'],
      description:
        'Real-time Slack Socket Mode bot that detects critical production alerts and automatically forwards them to Google Chat. Includes a web-based Alert Forwarder Console to manage alert routing, runbooks, and daily alert counters.',
    },
    {
      name: 'House Rental Finder',
      stack: ['HTML', 'CSS', 'JavaScript'],
      categories: ['Frontend'],
      repo: 'https://github.com/Sudeep7019/House-Rental-Finder',
      description:
        'Web application to simplify searching, filtering, listing, and managing rental properties by price and location.',
    },
    {
      name: 'Hospital Frontend',
      stack: ['TypeScript', 'Web UI'],
      categories: ['Frontend'],
      repo: 'https://github.com/Sudeep7019/Hospital-Frontend',
      description:
        'Frontend web application built in TypeScript for hospital workflows.',
    },
    {
      name: 'Scalable Multimedia Storage Architecture',
      stack: ['AWS', 'Cloud Storage', 'System Design'],
      categories: ['Cloud', 'Systems'],
      description:
        'Cloud storage architecture designed on AWS concepts for large-scale multimedia volumes, focused on scalability and durability.',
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
      label: 'Testing, Data & Platforms',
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
  | 'Cloud'
  | 'SRE'
  | 'Systems'
  | 'Full-stack'
  | 'Frontend'

export const projectFilters: ProjectCategory[] = [
  'All',
  'Cloud',
  'SRE',
  'Systems',
  'Full-stack',
  'Frontend',
]
