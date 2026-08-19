import { Job, JobSource, PipelineNodeData, Application, TelemetryLog, UserProfile, UserSettings } from '../types';

export const INITIAL_MOCK_JOBS: Job[] = [
  {
    id: 'job-001',
    title: 'Senior Python / FastAPI Architect',
    company: 'Apex Scale Labs',
    location: 'Bangalore, India (Hybrid)',
    salary: '₹28L - ₹38L / year',
    salaryMin: 28,
    salaryMax: 38,
    jobType: 'Full Time',
    experience: 'Senior (5-8y)',
    skills: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes', 'gRPC'],
    description: 'We are looking for a high-performance Backend Engineer with deep mastery of asynchronous Python and FastAPI to architect our distributed real-time aggregation engine handling over 50k requests/sec.',
    responsibilities: [
      'Architect and maintain ultra-low-latency asynchronous microservices using FastAPI and asyncpg.',
      'Design high-throughput message streaming queues using Redis Streams and Kafka.',
      'Optimize complex PostgreSQL queries, partitioning strategies, and database indexing.',
      'Collaborate with the infrastructure team on container orchestration in Kubernetes clusters.'
    ],
    requirements: [
      '5+ years of production experience building Python distributed systems.',
      'Deep knowledge of Python asyncio event loops, concurrency models, and memory profiling.',
      'Hands-on experience with SQL query optimization, Redis cache patterns, and microservice architectures.',
      'Solid foundation in Docker containerization, CI/CD pipelines, and cloud environments.'
    ],
    benefits: [
      'Competitive equity stock options (ESOPs)',
      'Comprehensive health & accidental insurance for family',
      'Annual tech gear allowance of ₹1,50,000',
      'Flexible working hours & hybrid flexibility'
    ],
    aboutCompany: {
      overview: 'Apex Scale Labs is a high-frequency telemetry and distributed systems intelligence platform powering modern enterprise engineering teams.',
      industry: 'Enterprise SaaS / High-Frequency Data',
      size: '120 - 250 Employees',
      founded: '2021',
      website: 'https://apexscalelabs.io'
    },
    source: 'TechBoards Global',
    sourceUrl: 'https://techboards.io/jobs/001',
    postedAt: '2 hours ago',
    isFeatured: true,
    matchScore: 98
  },
  {
    id: 'job-002',
    title: 'Staff Full Stack React / Node Engineer',
    company: 'Velox Dynamics',
    location: 'Remote (India)',
    salary: '₹32L - ₹45L / year',
    salaryMin: 32,
    salaryMax: 45,
    jobType: 'Remote',
    experience: 'Lead / Staff (8+y)',
    skills: ['React', 'TypeScript', 'Node.js', 'Next.js', 'Tailwind CSS', 'GraphQL', 'AWS'],
    description: 'Velox Dynamics seeks a Staff Full Stack Engineer to lead our client-facing web acceleration platform. You will spearhead frontend performance, component design systems, and resilient Node.js gateway services.',
    responsibilities: [
      'Lead architecture and development of ultra-responsive web experiences in React, TypeScript, and Next.js.',
      'Establish enterprise design tokens, component libraries, and frontend performance monitoring.',
      'Design resilient BFF (Backend-For-Frontend) services using Node.js and GraphQL.',
      'Mentor senior engineers and conduct thorough code reviews for architectural integrity.'
    ],
    requirements: [
      '8+ years in web software engineering with extensive React & TypeScript depth.',
      'Proven track record of building production design systems and high-traffic web applications.',
      'Deep understanding of browser rendering engines, Web Vitals, SSR, and micro-frontends.',
      'Strong communication skills with experience driving technical RFCs.'
    ],
    benefits: [
      '100% remote-first work culture with home office setup stipend',
      'Unlimited wellness leaves and comprehensive family health coverage',
      'Annual learning and conference sponsorship'
    ],
    aboutCompany: {
      overview: 'Velox Dynamics builds speed-optimized cloud interfaces and developer toolchains for high-growth tech firms.',
      industry: 'Developer Tools & Cloud Platforms',
      size: '200 - 500 Employees',
      founded: '2019',
      website: 'https://veloxdynamics.com'
    },
    source: 'DevHiring Hub',
    sourceUrl: 'https://devhiring.hub/jobs/002',
    postedAt: '4 hours ago',
    isFeatured: true,
    matchScore: 94
  },
  {
    id: 'job-003',
    title: 'AI / Machine Learning Infrastructure Engineer',
    company: 'NeuralTorque Systems',
    location: 'Hyderabad, India',
    salary: '₹35L - ₹50L / year',
    salaryMin: 35,
    salaryMax: 50,
    jobType: 'Full Time',
    experience: 'Senior (5-8y)',
    skills: ['PyTorch', 'Python', 'vLLM', 'CUDA', 'Triton', 'Ray', 'Kubernetes', 'MLOps'],
    description: 'Join NeuralTorque to design high-throughput inference runtimes and distributed model training pipelines for next-generation generative AI models deployed on GPU clusters.',
    responsibilities: [
      'Deploy and optimize high-throughput model serving pipelines utilizing vLLM, TensorRT-LLM, and Triton.',
      'Scale distributed training jobs across multi-node GPU clusters using Ray and PyTorch FSDP.',
      'Build automated evaluation and telemetry pipelines tracking latency, tokens/sec, and GPU memory utilization.',
      'Collaborate with AI researchers to optimize CUDA kernels and model quantization.'
    ],
    requirements: [
      '5+ years engineering scalable ML infrastructure and low-latency inference pipelines.',
      'Expertise in Python, PyTorch, GPU profiling (NVIDIA Nsight), and model quantization techniques.',
      'Production experience with Kubernetes, Ray cluster orchestration, and high-speed networking.'
    ],
    benefits: [
      'Access to state-of-the-art GPU clusters (H100/A100s)',
      'Substantial equity grant with annual liquidity windows',
      'Top-tier medical coverage and catered gourmet meals'
    ],
    aboutCompany: {
      overview: 'NeuralTorque Systems builds foundational machine learning infrastructure that powers real-time enterprise AI applications.',
      industry: 'Artificial Intelligence & Deep Tech',
      size: '80 - 150 Employees',
      founded: '2022',
      website: 'https://neuraltorque.ai'
    },
    source: 'AI/ML Registry',
    sourceUrl: 'https://aimlregistry.com/jobs/003',
    postedAt: '6 hours ago',
    isFeatured: true,
    matchScore: 91
  },
  {
    id: 'job-004',
    title: 'Backend Systems Engineer (Go / Rust)',
    company: 'HyperShift Data',
    location: 'Pune, India (Hybrid)',
    salary: '₹24L - ₹34L / year',
    salaryMin: 24,
    salaryMax: 34,
    jobType: 'Full Time',
    experience: 'Mid-Level (3-5y)',
    skills: ['Golang', 'Rust', 'Kafka', 'PostgreSQL', 'Prometheus', 'Grafana', 'Linux'],
    description: 'Seeking a mid-to-senior backend engineer who loves memory efficiency, zero-allocation Go routines, and concurrent stream processing pipelines.',
    responsibilities: [
      'Build stream processing engines ingesting 100M+ events daily with sub-millisecond p99 latency.',
      'Write safe, high-performance Go and Rust microservices with thorough unit and integration testing.',
      'Implement deep Prometheus metrics, structured logging, and distributed tracing via OpenTelemetry.',
      'Maintain database integrity across distributed multi-region shards.'
    ],
    requirements: [
      '3+ years professional experience building backend systems in Go or Rust.',
      'Strong grasp of data structures, concurrency primitives, networking protocols (TCP/HTTP/gRPC).',
      'Experience running stateful services on Linux and cloud providers.'
    ],
    benefits: [
      'Flexible work hours and hybrid commute allowance',
      'Annual wellness bonus & gym membership',
      'MacBook Pro M3 Max workstation setup'
    ],
    aboutCompany: {
      overview: 'HyperShift Data provides stream processing backbones for global fintech and mobility platforms.',
      industry: 'Data Infrastructure',
      size: '50 - 100 Employees',
      founded: '2020',
      website: 'https://hypershiftdata.io'
    },
    source: 'RemoteFoundry',
    sourceUrl: 'https://remotefoundry.com/jobs/004',
    postedAt: '1 day ago',
    isFeatured: false,
    matchScore: 88
  },
  {
    id: 'job-005',
    title: 'Cloud DevOps & Site Reliability Engineer',
    company: 'Apex Scale Labs',
    location: 'Bangalore, India',
    salary: '₹22L - ₹30L / year',
    salaryMin: 22,
    salaryMax: 30,
    jobType: 'Full Time',
    experience: 'Mid-Level (3-5y)',
    skills: ['Terraform', 'Kubernetes', 'AWS', 'CI/CD', 'GitHub Actions', 'ArgoCD', 'Linux'],
    description: 'Lead infrastructure-as-code initiatives, automated blue-green deployments, and 99.99% uptime guarantees across multi-region Kubernetes clusters.',
    responsibilities: [
      'Manage multi-region AWS cloud infrastructure using Terraform and GitOps with ArgoCD.',
      'Automate deployment pipelines in GitHub Actions with security scans and automated rollback triggers.',
      'Fine-tune cluster autoscaling, spot instance management, and cloud cost optimization.',
      'Participate in on-call rotations and post-mortem investigations.'
    ],
    requirements: [
      '3-5 years in SRE or DevOps roles supporting 24/7 production environments.',
      'Expertise in Kubernetes (EKS), Terraform, Docker, and Linux system internals.',
      'Familiarity with security compliance and IAM least-privilege architecture.'
    ],
    benefits: [
      'On-call compensation bonus & rest days',
      'Comprehensive medical insurance',
      'Continuous certification sponsorship (AWS/CKA)'
    ],
    aboutCompany: {
      overview: 'Apex Scale Labs provides telemetry intelligence and cloud optimization software.',
      industry: 'Enterprise SaaS',
      size: '120 - 250 Employees',
      founded: '2021',
      website: 'https://apexscalelabs.io'
    },
    source: 'TechBoards Global',
    sourceUrl: 'https://techboards.io/jobs/005',
    postedAt: '1 day ago',
    isFeatured: false,
    matchScore: 85
  },
  {
    id: 'job-006',
    title: 'Junior Frontend Developer (React / TS)',
    company: 'PulseRide Digital',
    location: 'Gurgaon / Delhi NCR',
    salary: '₹8L - ₹14L / year',
    salaryMin: 8,
    salaryMax: 14,
    jobType: 'Full Time',
    experience: 'Junior (1-3y)',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'REST APIs', 'Git'],
    description: 'Looking for a passionate junior developer with an eye for UI polish, fluid micro-animations, and clean component architecture.',
    responsibilities: [
      'Develop pixel-perfect, mobile-first UI components using React, TypeScript, and Tailwind CSS.',
      'Integrate frontend views with REST APIs and manage client state using React Query and Context.',
      'Write clean, accessible HTML/CSS adhering to web standards.',
      'Fix UI bugs, improve page load performance, and optimize asset delivery.'
    ],
    requirements: [
      '1-3 years of experience with modern React (hooks, functional components) and TypeScript.',
      'Familiarity with modern styling workflows like Tailwind CSS.',
      'Enthusiasm for high-polish user experiences and responsive layout design.'
    ],
    benefits: [
      'Mentorship from staff and principal engineers',
      'Quarterly learning book allowances',
      'Free snacks and cafeteria meals at office'
    ],
    aboutCompany: {
      overview: 'PulseRide Digital designs mobile commerce and interactive web experiences for modern consumer brands.',
      industry: 'Consumer Tech / Digital Products',
      size: '40 - 80 Employees',
      founded: '2023',
      website: 'https://pulseride.digital'
    },
    source: 'Public Job Board',
    sourceUrl: 'https://publicboard.io/jobs/006',
    postedAt: '1 day ago',
    isFeatured: false,
    matchScore: 82
  },
  {
    id: 'job-007',
    title: 'Data Platform Engineer (Spark / Snowflake)',
    company: 'GridMatrix Analytics',
    location: 'Mumbai, India (Hybrid)',
    salary: '₹26L - ₹36L / year',
    salaryMin: 26,
    salaryMax: 36,
    jobType: 'Full Time',
    experience: 'Senior (5-8y)',
    skills: ['Apache Spark', 'Python', 'Snowflake', 'dbt', 'Airflow', 'SQL', 'AWS S3'],
    description: 'Build enterprise data lakes and low-latency ETL/ELT pipelines ingesting petabytes of event streams into analytical data warehouses.',
    responsibilities: [
      'Design resilient data extraction and transformation pipelines with Apache Spark and dbt.',
      'Orchestrate multi-dependency batch workflows in Apache Airflow.',
      'Optimize Snowflake compute warehouses, data clustering, and query latency.',
      'Ensure data governance, schema validation, and lineage tracking.'
    ],
    requirements: [
      '5+ years working with distributed data frameworks (Spark, PySpark, Snowflake).',
      'Mastery of advanced SQL and relational data modeling.',
      'Experience with cloud storage architectures (S3, Parquet, Iceberg).'
    ],
    benefits: [
      'Competitive compensation with performance bonus',
      'Full health benefits covering parents & dependents',
      'Hybrid commute allowance'
    ],
    aboutCompany: {
      overview: 'GridMatrix Analytics provides financial and marketing attribution intelligence to multinational brands.',
      industry: 'Big Data & Analytics',
      size: '300 - 600 Employees',
      founded: '2018',
      website: 'https://gridmatrix.io'
    },
    source: 'TechBoards Global',
    sourceUrl: 'https://techboards.io/jobs/007',
    postedAt: '2 days ago',
    isFeatured: false,
    matchScore: 80
  },
  {
    id: 'job-008',
    title: 'Mobile Application Engineer (React Native)',
    company: 'MotoTrack Mobility',
    location: 'Remote (India)',
    salary: '₹16L - ₹24L / year',
    salaryMin: 16,
    salaryMax: 24,
    jobType: 'Remote',
    experience: 'Mid-Level (3-5y)',
    skills: ['React Native', 'TypeScript', 'Redux Toolkit', 'iOS', 'Android', 'BLE', 'Maps API'],
    description: 'Help develop our high-speed telemetry mobile companion app connecting motorcycle sensors and GPS tracking to riders worldwide.',
    responsibilities: [
      'Develop cross-platform iOS and Android mobile features using React Native and TypeScript.',
      'Integrate Bluetooth Low Energy (BLE) peripheral communication and real-time GPS telemetry.',
      'Deliver smooth 60fps animations and offline-first local data syncing.',
      'Publish and manage builds through Apple App Store and Google Play Console.'
    ],
    requirements: [
      '3+ years building and deploying React Native applications.',
      'Solid grasp of native modules, background tasks, and mobile performance optimization.',
      'Strong TypeScript and state management experience.'
    ],
    benefits: [
      'Remote-first stipend and phone allowance',
      'Annual motorcycle gear or fitness allowance',
      'Generous PTO policy'
    ],
    aboutCompany: {
      overview: 'MotoTrack builds connected vehicle IoT telemetry apps for two-wheeler enthusiasts.',
      industry: 'Connected IoT / Automotive Tech',
      size: '35 - 70 Employees',
      founded: '2021',
      website: 'https://mototrack.app'
    },
    source: 'DevHiring Hub',
    sourceUrl: 'https://devhiring.hub/jobs/008',
    postedAt: '2 days ago',
    isFeatured: false,
    matchScore: 86
  },
  {
    id: 'job-009',
    title: 'Software Engineer Intern (Python / Web)',
    company: 'Redline Motors R&D',
    location: 'Bangalore, India',
    salary: '₹35,000 - ₹50,000 / month',
    salaryMin: 4,
    salaryMax: 6,
    jobType: 'Internship',
    experience: 'Fresher (0-1y)',
    skills: ['Python', 'Django', 'FastAPI', 'PostgreSQL', 'Git', 'Linux'],
    description: 'Kickstart your engineering journey at Redline Motors R&D. Work alongside senior architects building internal telemetry scrapers and diagnostic dashboards.',
    responsibilities: [
      'Assist in writing clean Python scripts for public API data ingestion.',
      'Write automated unit tests and test fixtures to ensure high parser accuracy.',
      'Contribute to internal developer documentation and dashboard UI components.'
    ],
    requirements: [
      'B.Tech / B.E. in Computer Science or related field graduating in 2025/2026.',
      'Solid command of Python programming fundamentals and basic SQL queries.',
      'Curiosity, quick learning ability, and strong problem-solving mindset.'
    ],
    benefits: [
      'Pre-Placement Offer (PPO) opportunities based on performance',
      'Daily catered meals and company transit',
      'Mentorship from principal engineers'
    ],
    aboutCompany: {
      overview: 'Redline Motors R&D develops next-generation powertrain simulation and telemetry systems.',
      industry: 'High-Tech Mobility & Engineering',
      size: '500+ Employees',
      founded: '2017',
      website: 'https://redlinemotors.dev'
    },
    source: 'Public Job Board',
    sourceUrl: 'https://publicboard.io/jobs/009',
    postedAt: '3 days ago',
    isFeatured: false,
    matchScore: 78
  },
  {
    id: 'job-010',
    title: 'Senior Product Security Engineer',
    company: 'ShieldCore Tech',
    location: 'Remote (India)',
    salary: '₹30L - ₹42L / year',
    salaryMin: 30,
    salaryMax: 42,
    jobType: 'Remote',
    experience: 'Senior (5-8y)',
    skills: ['AppSec', 'Penetration Testing', 'Python', 'OAuth2', 'Kubernetes Security', 'OWASP'],
    description: 'Protect our high-velocity API ecosystem from threats. Conduct proactive vulnerability assessments, threat modeling, and code security audits.',
    responsibilities: [
      'Perform continuous security reviews, SAST/DAST automation, and API penetration tests.',
      'Implement zero-trust security postures across Kubernetes workloads and cloud IAM.',
      'Collaborate with developers to remediate vulnerabilities and build secure coding practices.'
    ],
    requirements: [
      '5+ years in application security, penetration testing, or product security engineering.',
      'Deep understanding of OWASP Top 10, cryptographic standards, and authentication protocols.',
      'Recognized certifications (OSCP, CISSP) are a plus.'
    ],
    benefits: [
      '100% remote flexibility',
      'Comprehensive medical insurance & mental wellness coverage',
      'Annual security research conference budget'
    ],
    aboutCompany: {
      overview: 'ShieldCore Tech builds automated API threat detection and zero-trust perimeter engines.',
      industry: 'Cybersecurity',
      size: '90 - 180 Employees',
      founded: '2020',
      website: 'https://shieldcore.tech'
    },
    source: 'RemoteFoundry',
    sourceUrl: 'https://remotefoundry.com/jobs/010',
    postedAt: '3 days ago',
    isFeatured: false,
    matchScore: 84
  },
  {
    id: 'job-011',
    title: 'Full Stack Python & React Developer',
    company: 'Krypton Labs',
    location: 'Bangalore, India',
    salary: '₹15L - ₹22L / year',
    salaryMin: 15,
    salaryMax: 22,
    jobType: 'Full Time',
    experience: 'Junior (1-3y)',
    skills: ['Python', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'Docker'],
    description: 'Looking for a dynamic full stack engineer eager to build modern dashboards and fast asynchronous REST endpoints.',
    responsibilities: [
      'Build end-to-end features spanning React frontend interfaces and FastAPI backend services.',
      'Write database migrations and maintain relational schema integrity.',
      'Collaborate on sprint planning and product requirement specifications.'
    ],
    requirements: [
      '2+ years experience building web applications in Python and modern React.',
      'Experience with relational databases and RESTful API architecture.',
      'Familiarity with Git branching and containerized local development.'
    ],
    benefits: [
      'Competitive salary package',
      'Health insurance for self and family',
      'Annual training & development fund'
    ],
    aboutCompany: {
      overview: 'Krypton Labs provides operational analytics and customer insights platforms for tech brands.',
      industry: 'Software & Technology',
      size: '60 - 120 Employees',
      founded: '2021',
      website: 'https://kryptonlabs.in'
    },
    source: 'TechBoards Global',
    sourceUrl: 'https://techboards.io/jobs/011',
    postedAt: '3 days ago',
    isFeatured: false,
    matchScore: 89
  },
  {
    id: 'job-012',
    title: 'Principal Distributed Systems Architect',
    company: 'TitanScale Cloud',
    location: 'Bangalore / Remote',
    salary: '₹45L - ₹65L / year',
    salaryMin: 45,
    salaryMax: 65,
    jobType: 'Full Time',
    experience: 'Lead / Staff (8+y)',
    skills: ['Go', 'Rust', 'Distributed Systems', 'Raft', 'Cassandra', 'Kafka', 'System Design'],
    description: 'Lead the technical vision for our petabyte-scale event routing fabric. Work on consensus algorithms, high-throughput replication, and multi-tenant isolation.',
    responsibilities: [
      'Define multi-year architectural roadmaps for distributed storage and stream routing engines.',
      'Solve challenging problems in latency consistency, fault tolerance, and partition resilience.',
      'Mentor and elevate the broader engineering organization through technical leadership.'
    ],
    requirements: [
      '10+ years engineering large-scale distributed systems and databases in production.',
      'Proven mastery of consensus protocols (Raft, Paxos), vector clocks, and storage engines (LSM trees).',
      'Exceptional architectural design and communication abilities.'
    ],
    benefits: [
      'Industry-leading equity grants and executive compensation',
      'Flexible remote/on-site choices with first-class travel budget',
      'Comprehensive executive wellness package'
    ],
    aboutCompany: {
      overview: 'TitanScale Cloud powers mission-critical real-time data backbones for global enterprises.',
      industry: 'Cloud Infrastructure',
      size: '500+ Employees',
      founded: '2016',
      website: 'https://titanscale.cloud'
    },
    source: 'DevHiring Hub',
    sourceUrl: 'https://devhiring.hub/jobs/012',
    postedAt: '4 days ago',
    isFeatured: true,
    matchScore: 96
  },
  {
    id: 'job-013',
    title: 'Lead QA Automation Engineer',
    company: 'Velox Dynamics',
    location: 'Pune, India',
    salary: '₹20L - ₹28L / year',
    salaryMin: 20,
    salaryMax: 28,
    jobType: 'Full Time',
    experience: 'Senior (5-8y)',
    skills: ['Playwright', 'Cypress', 'TypeScript', 'Python', 'CI/CD', 'API Testing', 'Performance Testing'],
    description: 'Champion automated quality engineering. Build scalable end-to-end testing frameworks, API contract testing, and performance stress suites.',
    responsibilities: [
      'Design, maintain, and scale automated E2E test suites using Playwright and TypeScript.',
      'Integrate automated regression testing into daily GitHub Actions CI workflows.',
      'Conduct load and stress testing using k6 and Locust against production-scale APIs.'
    ],
    requirements: [
      '5+ years in software quality engineering with strong TypeScript/Python automation skills.',
      'Proven expertise in Playwright/Cypress and headless browser testing.',
      'Experience with performance benchmarking and REST API validation.'
    ],
    benefits: [
      'Health insurance & dental cover',
      'Quarterly performance bonuses',
      'Flexible work schedules'
    ],
    aboutCompany: {
      overview: 'Velox Dynamics develops developer toolchains and speed-optimized cloud platforms.',
      industry: 'Developer Tools',
      size: '200 - 500 Employees',
      founded: '2019',
      website: 'https://veloxdynamics.com'
    },
    source: 'DevHiring Hub',
    sourceUrl: 'https://devhiring.hub/jobs/013',
    postedAt: '4 days ago',
    isFeatured: false,
    matchScore: 79
  },
  {
    id: 'job-014',
    title: 'Frontend UI/UX Engineer (Design Systems)',
    company: 'ChronoMotion Tech',
    location: 'Remote (India)',
    salary: '₹22L - ₹32L / year',
    salaryMin: 22,
    salaryMax: 32,
    jobType: 'Remote',
    experience: 'Mid-Level (3-5y)',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Figma', 'Storybook', 'Accessibility'],
    description: 'Craft mesmerizing, dark-mode-first web user interfaces. You will own our open-source design system, micro-interactions, and visual animation libraries.',
    responsibilities: [
      'Build reusable, accessible, and high-performance component systems in React & Storybook.',
      'Implement fluid 60fps micro-interactions and layout transitions using Framer Motion.',
      'Partner closely with product designers to bridge Figma components into production code.'
    ],
    requirements: [
      '3-5 years specializing in frontend engineering with an exceptional aesthetic portfolio.',
      'Deep mastery of CSS layout, Tailwind, Framer Motion, and web animation performance.',
      'Strong eye for typography, spacing, contrast, and subtle dark-theme glows.'
    ],
    benefits: [
      'Home office setup allowance (₹1,00,000)',
      '100% remote autonomy',
      'Annual tech gadgets budget'
    ],
    aboutCompany: {
      overview: 'ChronoMotion creates motion-first design tooling and interactive digital experiences.',
      industry: 'Design Tech / Creative SaaS',
      size: '40 - 90 Employees',
      founded: '2022',
      website: 'https://chronomotion.design'
    },
    source: 'RemoteFoundry',
    sourceUrl: 'https://remotefoundry.com/jobs/014',
    postedAt: '5 days ago',
    isFeatured: true,
    matchScore: 97
  },
  {
    id: 'job-015',
    title: 'Senior Data Scientist (NLP / LLM)',
    company: 'NeuralTorque Systems',
    location: 'Hyderabad, India',
    salary: '₹30L - ₹45L / year',
    salaryMin: 30,
    salaryMax: 45,
    jobType: 'Full Time',
    experience: 'Senior (5-8y)',
    skills: ['Python', 'PyTorch', 'HuggingFace', 'LangChain', 'RAG', 'Vector DBs', 'Fine-tuning'],
    description: 'Design state-of-the-art retrieval-augmented generation (RAG) pipelines, domain-specific model fine-tuning (LoRA/QLoRA), and semantic search algorithms.',
    responsibilities: [
      'Develop and fine-tune open-source LLMs (Llama 3, Mistral) for domain-specific coding and parsing tasks.',
      'Architect hybrid semantic and BM25 vector search retrieval pipelines over millions of documents.',
      'Evaluate model hallucinations, precision, and latency in production environments.'
    ],
    requirements: [
      '5+ years experience applying NLP, machine learning, and deep learning models.',
      'Hands-on expertise with HuggingFace transformers, PyTorch, and vector databases (Milvus, Qdrant).',
      'Strong publication or production track record in AI systems.'
    ],
    benefits: [
      'High-tier GPU access and research freedom',
      'Substantial equity stock options',
      'Comprehensive family insurance'
    ],
    aboutCompany: {
      overview: 'NeuralTorque Systems builds foundational AI infrastructure for automated enterprise workflows.',
      industry: 'Artificial Intelligence',
      size: '80 - 150 Employees',
      founded: '2022',
      website: 'https://neuraltorque.ai'
    },
    source: 'AI/ML Registry',
    sourceUrl: 'https://aimlregistry.com/jobs/015',
    postedAt: '5 days ago',
    isFeatured: false,
    matchScore: 92
  },
  {
    id: 'job-016',
    title: 'Junior Backend Python Developer',
    company: 'ByteCraft Sol',
    location: 'Noida / Delhi NCR',
    salary: '₹7L - ₹12L / year',
    salaryMin: 7,
    salaryMax: 12,
    jobType: 'Full Time',
    experience: 'Junior (1-3y)',
    skills: ['Python', 'Django', 'REST APIs', 'PostgreSQL', 'Redis', 'Git'],
    description: 'Looking for a junior backend engineer eager to write clean Python services, integrate third-party APIs, and improve database query performance.',
    responsibilities: [
      'Develop and document RESTful endpoints in Python.',
      'Write database queries and ensure appropriate indexing.',
      'Assist in debugging production issues and writing regression tests.'
    ],
    requirements: [
      '1-3 years Python programming experience.',
      'Familiarity with relational databases (PostgreSQL/MySQL) and basic caching.',
      'Good teamwork and communication skills.'
    ],
    benefits: [
      'Annual performance bonus',
      'Group health insurance',
      'Regular team hackathons'
    ],
    aboutCompany: {
      overview: 'ByteCraft Solutions creates enterprise backend integrations and CRM workflow tools.',
      industry: 'IT Services / Enterprise Software',
      size: '100 - 200 Employees',
      founded: '2020',
      website: 'https://bytecraft.dev'
    },
    source: 'Public Job Board',
    sourceUrl: 'https://publicboard.io/jobs/016',
    postedAt: '6 days ago',
    isFeatured: false,
    matchScore: 76
  },
  {
    id: 'job-017',
    title: 'Staff Kubernetes & Cloud Architect',
    company: 'TitanScale Cloud',
    location: 'Bangalore, India (Hybrid)',
    salary: '₹40L - ₹55L / year',
    salaryMin: 40,
    salaryMax: 55,
    jobType: 'Full Time',
    experience: 'Lead / Staff (8+y)',
    skills: ['Kubernetes', 'Golang', 'eBPF', 'Cilium', 'Terraform', 'AWS', 'Multi-Cluster'],
    description: 'Lead our next-generation container networking and multi-cluster mesh architecture using eBPF and Cilium across thousands of bare-metal nodes.',
    responsibilities: [
      'Architect resilient multi-tenant Kubernetes control planes across hybrid cloud regions.',
      'Implement eBPF-powered network observability, load balancing, and zero-trust security policies.',
      'Establish enterprise disaster recovery strategies and multi-region failover protocols.'
    ],
    requirements: [
      '8+ years in cloud infrastructure, Kubernetes engineering, and distributed networking.',
      'Hands-on experience with eBPF, Cilium CNI, Istio/Envoy, and Linux kernel tuning.',
      'Track record of operating mission-critical clusters with high reliability.'
    ],
    benefits: [
      'Generous equity incentives',
      'Comprehensive executive medical and life insurance',
      'Flexible annual conference and travel allowances'
    ],
    aboutCompany: {
      overview: 'TitanScale Cloud powers global cloud infrastructure backbones.',
      industry: 'Cloud Infrastructure',
      size: '500+ Employees',
      founded: '2016',
      website: 'https://titanscale.cloud'
    },
    source: 'DevHiring Hub',
    sourceUrl: 'https://devhiring.hub/jobs/017',
    postedAt: '6 days ago',
    isFeatured: false,
    matchScore: 87
  },
  {
    id: 'job-018',
    title: 'Contract Full Stack React / Python Developer',
    company: 'RapidVelocity Inc.',
    location: 'Remote',
    salary: '₹1.8L - ₹2.5L / month',
    salaryMin: 21,
    salaryMax: 30,
    jobType: 'Contract',
    experience: 'Mid-Level (3-5y)',
    skills: ['React', 'Python', 'FastAPI', 'PostgreSQL', 'Tailwind CSS', 'AWS'],
    description: 'A fast-paced 6-month contract role to build out an internal analytics portal and job matching pipeline dashboard.',
    responsibilities: [
      'Build responsive frontend views in React & Tailwind CSS.',
      'Implement backend CRUD and search endpoints in FastAPI.',
      'Deploy application containers on AWS ECS with automated CI/CD.'
    ],
    requirements: [
      '3-5 years full stack development experience.',
      'Strong proficiency in Python, FastAPI, React, and TypeScript.',
      'Ability to deliver features autonomously in an agile sprint cadence.'
    ],
    benefits: [
      'Flexible 100% remote schedule',
      'Opportunity for full-time conversion at contract conclusion',
      'Bi-weekly milestone payouts'
    ],
    aboutCompany: {
      overview: 'RapidVelocity helps early-stage venture startups rapidly prototype and launch software products.',
      industry: 'Venture Studio / Product Engineering',
      size: '25 - 50 Employees',
      founded: '2023',
      website: 'https://rapidvelocity.tech'
    },
    source: 'RemoteFoundry',
    sourceUrl: 'https://remotefoundry.com/jobs/018',
    postedAt: '1 week ago',
    isFeatured: false,
    matchScore: 83
  },
  {
    id: 'job-019',
    title: 'Senior Engineering Manager (Data Platform)',
    company: 'HyperShift Data',
    location: 'Bangalore, India',
    salary: '₹42L - ₹58L / year',
    salaryMin: 42,
    salaryMax: 58,
    jobType: 'Full Time',
    experience: 'Lead / Staff (8+y)',
    skills: ['Engineering Management', 'Data Engineering', 'Kafka', 'Spark', 'Mentorship', 'Agile'],
    description: 'Lead and scale a high-caliber team of 10+ data platform engineers building high-frequency stream aggregation systems.',
    responsibilities: [
      'Lead engineering execution, sprint planning, and quarterly OKR delivery for data systems.',
      'Hire, mentor, and foster career growth for senior and staff engineers.',
      'Collaborate with Product and Business leaders to align infrastructure roadmaps.'
    ],
    requirements: [
      '3+ years in engineering management plus 5+ years prior hands-on software development.',
      'Strong background in data platforms (Kafka, Spark, Snowflake, Flink).',
      'Passionate about inclusive culture, engineering excellence, and fast execution.'
    ],
    benefits: [
      'Leadership equity package',
      'Comprehensive family insurance & executive checkups',
      'Car lease policy & wellness stipend'
    ],
    aboutCompany: {
      overview: 'HyperShift Data provides stream processing backbones for fintech and mobility platforms.',
      industry: 'Data Infrastructure',
      size: '50 - 100 Employees',
      founded: '2020',
      website: 'https://hypershiftdata.io'
    },
    source: 'TechBoards Global',
    sourceUrl: 'https://techboards.io/jobs/019',
    postedAt: '1 week ago',
    isFeatured: false,
    matchScore: 90
  },
  {
    id: 'job-020',
    title: 'Site Reliability & Security Specialist',
    company: 'ShieldCore Tech',
    location: 'Bangalore, India (Hybrid)',
    salary: '₹25L - ₹35L / year',
    salaryMin: 25,
    salaryMax: 35,
    jobType: 'Full Time',
    experience: 'Mid-Level (3-5y)',
    skills: ['SRE', 'Linux', 'Python', 'Terraform', 'Prometheus', 'Incident Response'],
    description: 'Ensure the resilience, security hardening, and high availability of mission-critical production infrastructure.',
    responsibilities: [
      'Develop automated health monitoring, synthetic probes, and alerting rules in Prometheus and Datadog.',
      'Manage incident response workflows, root-cause analysis, and disaster recovery drills.',
      'Harden cloud infrastructure and enforce automated compliance audits.'
    ],
    requirements: [
      '3-5 years in SRE or security infrastructure operations.',
      'Proficiency in Linux internals, networking, and scripting with Python/Bash.',
      'Experience with infrastructure-as-code and configuration management.'
    ],
    benefits: [
      'Competitive salary + performance incentive',
      'Hybrid commute allowance',
      'Comprehensive medical insurance'
    ],
    aboutCompany: {
      overview: 'ShieldCore Tech develops automated API defense engines.',
      industry: 'Cybersecurity',
      size: '90 - 180 Employees',
      founded: '2020',
      website: 'https://shieldcore.tech'
    },
    source: 'RemoteFoundry',
    sourceUrl: 'https://remotefoundry.com/jobs/020',
    postedAt: '1 week ago',
    isFeatured: false,
    matchScore: 81
  }
];

export const INITIAL_JOB_SOURCES: JobSource[] = [
  {
    id: 'src-01',
    name: 'TechBoards Global',
    iconName: 'Globe',
    status: 'ACTIVE',
    totalJobs: 4820,
    newJobsToday: 412,
    lastFetchTime: '1 min ago',
    fetchIntervalMinutes: 5,
    latencyMs: 142,
    successRate: 99.4,
    endpointUrl: 'https://api.techboards.io/v2/stream',
    description: 'High-frequency aggregation of global tech engineering and cloud architecture roles.'
  },
  {
    id: 'src-02',
    name: 'DevHiring Hub',
    iconName: 'Code2',
    status: 'ACTIVE',
    totalJobs: 3650,
    newJobsToday: 328,
    lastFetchTime: '3 mins ago',
    fetchIntervalMinutes: 10,
    latencyMs: 198,
    successRate: 98.8,
    endpointUrl: 'https://devhiring.hub/feeds/jobs.json',
    description: 'Verified direct listings from Series A through pre-IPO technology startups.'
  },
  {
    id: 'src-03',
    name: 'RemoteFoundry Index',
    iconName: 'Wifi',
    status: 'ACTIVE',
    totalJobs: 2190,
    newJobsToday: 245,
    lastFetchTime: '6 mins ago',
    fetchIntervalMinutes: 15,
    latencyMs: 230,
    successRate: 97.5,
    endpointUrl: 'https://remotefoundry.com/api/v1/remote-jobs',
    description: 'Global remote-first developer, DevOps, and design roles with salary transparency.'
  },
  {
    id: 'src-04',
    name: 'AI/ML Registry',
    iconName: 'Cpu',
    status: 'ACTIVE',
    totalJobs: 1140,
    newJobsToday: 164,
    lastFetchTime: '8 mins ago',
    fetchIntervalMinutes: 20,
    latencyMs: 165,
    successRate: 99.1,
    endpointUrl: 'https://aimlregistry.com/feed/rss.xml',
    description: 'Specialized deep learning, PyTorch, MLOps, and foundational model engineering vacancies.'
  },
  {
    id: 'src-05',
    name: 'Public Career Boards',
    iconName: 'Briefcase',
    status: 'DELAYED',
    totalJobs: 680,
    newJobsToday: 99,
    lastFetchTime: '22 mins ago',
    fetchIntervalMinutes: 30,
    latencyMs: 410,
    successRate: 92.4,
    endpointUrl: 'https://publicboard.io/api/jobs',
    description: 'Public domain internship and junior engineering listings parsed via rate-limited gateways.'
  }
];

export const INITIAL_PIPELINE_NODES: PipelineNodeData[] = [
  {
    id: 'node-1',
    name: 'PUBLIC JOB SOURCE',
    category: 'Ingestion Tier',
    description: 'Concurrent scrapers and webhooks streaming public career endpoints.',
    status: 'RUNNING',
    rpmRate: 6400,
    processedCount: 14820,
    latencyMs: 42,
    errorRate: 0.12,
    lastActive: 'Just now',
    icon: 'Radio',
    subMetrics: [
      { label: 'Active Endpoints', value: '18 Streamers' },
      { label: 'Ingest Rate', value: '420 payloads/min' }
    ]
  },
  {
    id: 'node-2',
    name: 'PYTHON FETCHER',
    category: 'Fetcher Engine',
    description: 'Asynchronous aiohttp worker pool handling rate-limiting and rotating proxies.',
    status: 'OPTIMAL',
    rpmRate: 7200,
    processedCount: 14820,
    latencyMs: 78,
    errorRate: 0.05,
    lastActive: 'Just now',
    icon: 'Terminal',
    subMetrics: [
      { label: 'Async Workers', value: '32 Pool Nodes' },
      { label: 'Throughput', value: '2.4k req/sec' }
    ]
  },
  {
    id: 'node-3',
    name: 'PARSER',
    category: 'Extraction Layer',
    description: 'High-speed DOM and JSON extractor normalizing salary, experience, and skills.',
    status: 'OPTIMAL',
    rpmRate: 6800,
    processedCount: 14650,
    latencyMs: 34,
    errorRate: 0.08,
    lastActive: 'Just now',
    icon: 'FileCode2',
    subMetrics: [
      { label: 'Schema Extraction', value: '99.8% Match' },
      { label: 'Skill Tagging', value: '180+ Taxonomy' }
    ]
  },
  {
    id: 'node-4',
    name: 'VALIDATION',
    category: 'Quality Gate',
    description: 'Deduplication, anti-spam filters, salary verification, and freshness checks.',
    status: 'OPTIMAL',
    rpmRate: 6100,
    processedCount: 14200,
    latencyMs: 22,
    errorRate: 0.02,
    lastActive: 'Just now',
    icon: 'ShieldCheck',
    subMetrics: [
      { label: 'Dedup Accuracy', value: '99.4%' },
      { label: 'Spam Rejected', value: '620 payloads' }
    ]
  },
  {
    id: 'node-5',
    name: 'DATABASE',
    category: 'Persistent Storage',
    description: 'Partitioned relational storage with vector embeddings for semantic job retrieval.',
    status: 'OPTIMAL',
    rpmRate: 5900,
    processedCount: 13850,
    latencyMs: 18,
    errorRate: 0.01,
    lastActive: 'Just now',
    icon: 'Database',
    subMetrics: [
      { label: 'Indexed Jobs', value: '12,480 Active' },
      { label: 'Disk IOPS', value: '4,800 IOPS' }
    ]
  },
  {
    id: 'node-6',
    name: 'FASTAPI',
    category: 'API Gateway',
    description: 'Asynchronous API layer serving cached queries and candidate matching scores.',
    status: 'OPTIMAL',
    rpmRate: 7500,
    processedCount: 28400,
    latencyMs: 14,
    errorRate: 0.00,
    lastActive: 'Just now',
    icon: 'Zap',
    subMetrics: [
      { label: 'p99 Latency', value: '18ms' },
      { label: 'Cache Hit Rate', value: '94.2%' }
    ]
  },
  {
    id: 'node-7',
    name: 'FRONTEND',
    category: 'Client Interface',
    description: 'Redline GT650-styled dark React application with instant UI reactivity.',
    status: 'OPTIMAL',
    rpmRate: 6500,
    processedCount: 34200,
    latencyMs: 8,
    errorRate: 0.00,
    lastActive: 'Just now',
    icon: 'Layout',
    subMetrics: [
      { label: 'Client Frame Rate', value: '60 FPS' },
      { label: 'First Contentful Paint', value: '0.4s' }
    ]
  },
  {
    id: 'node-8',
    name: 'DEPLOY',
    category: 'Edge Network',
    description: 'Global CDN distribution with automated zero-downtime rolling updates.',
    status: 'OPTIMAL',
    rpmRate: 5800,
    processedCount: 52000,
    latencyMs: 12,
    errorRate: 0.00,
    lastActive: 'Just now',
    icon: 'Server',
    subMetrics: [
      { label: 'Global Availability', value: '99.99%' },
      { label: 'Edge POPs', value: '280 Locations' }
    ]
  }
];

export const INITIAL_TELEMETRY_LOGS: TelemetryLog[] = [
  {
    id: 'log-1',
    timestamp: '14:22:04.182',
    nodeId: 'PYTHON FETCHER',
    level: 'SUCCESS',
    message: 'Fetched 412 new raw job payloads from TechBoards stream with 0 timeouts.'
  },
  {
    id: 'log-2',
    timestamp: '14:22:05.340',
    nodeId: 'PARSER',
    level: 'INFO',
    message: 'Normalized 412 payloads: 184 Python, 96 React, 42 Go, 90 AI/ML positions.'
  },
  {
    id: 'log-3',
    timestamp: '14:22:06.120',
    nodeId: 'VALIDATION',
    level: 'SUCCESS',
    message: 'Passed 398 verified jobs. 14 duplicates filtered out automatically.'
  },
  {
    id: 'log-4',
    timestamp: '14:22:06.890',
    nodeId: 'DATABASE',
    level: 'INFO',
    message: 'Committed batch insert of 398 records with generated vector embeddings.'
  },
  {
    id: 'log-5',
    timestamp: '14:22:08.450',
    nodeId: 'FASTAPI',
    level: 'SUCCESS',
    message: 'Cache warm-up finished: Redis keys updated in 12ms.'
  }
];

export const INITIAL_APPLICATIONS: Application[] = [
  {
    id: 'app-01',
    jobId: 'job-001',
    jobTitle: 'Senior Python / FastAPI Architect',
    company: 'Apex Scale Labs',
    location: 'Bangalore (Hybrid)',
    salary: '₹28L - ₹38L',
    appliedDate: '2026-08-16',
    stage: 'INTERVIEW',
    notes: 'Technical round scheduled with Lead Architect on Thursday at 3 PM. Review distributed async locks & Kafka partitions.',
    source: 'TechBoards Global',
    nextStep: 'System Design Interview',
    nextStepDate: 'Aug 21, 2026',
    priority: 'High',
    matchScore: 98
  },
  {
    id: 'app-02',
    jobId: 'job-002',
    jobTitle: 'Staff Full Stack React / Node Engineer',
    company: 'Velox Dynamics',
    location: 'Remote (India)',
    salary: '₹32L - ₹45L',
    appliedDate: '2026-08-14',
    stage: 'APPLIED',
    notes: 'Application submitted via referral link with customized cover letter highlighting design systems.',
    source: 'DevHiring Hub',
    nextStep: 'Recruiter Screening Call',
    priority: 'High',
    matchScore: 94
  },
  {
    id: 'app-03',
    jobId: 'job-003',
    jobTitle: 'AI / Machine Learning Infrastructure Engineer',
    company: 'NeuralTorque Systems',
    location: 'Hyderabad, India',
    salary: '₹35L - ₹50L',
    appliedDate: '2026-08-17',
    stage: 'SAVED',
    notes: 'Need to tailor resume with CUDA kernel optimization and vLLM benchmarking before applying.',
    source: 'AI/ML Registry',
    nextStep: 'Submit Application',
    priority: 'Medium',
    matchScore: 91
  },
  {
    id: 'app-04',
    jobId: 'job-014',
    jobTitle: 'Frontend UI/UX Engineer (Design Systems)',
    company: 'ChronoMotion Tech',
    location: 'Remote',
    salary: '₹22L - ₹32L',
    appliedDate: '2026-08-10',
    stage: 'SELECTED',
    notes: 'Received official offer letter! Base ₹28L + ₹4L joining bonus. Decision deadline Aug 25.',
    source: 'RemoteFoundry',
    nextStep: 'Offer Review & Negotiation',
    nextStepDate: 'Aug 25, 2026',
    priority: 'High',
    matchScore: 97
  },
  {
    id: 'app-05',
    jobId: 'job-012',
    jobTitle: 'Principal Distributed Systems Architect',
    company: 'TitanScale Cloud',
    location: 'Bangalore',
    salary: '₹45L - ₹65L',
    appliedDate: '2026-08-08',
    stage: 'REJECTED',
    notes: 'Position closed internally. Recruiter offered to keep profile active for upcoming Q4 Principal openings.',
    source: 'DevHiring Hub',
    priority: 'Low',
    matchScore: 96
  }
];

export const INITIAL_USER_PROFILE: UserProfile = {
  fullName: 'Vikram "Rider" Sharma',
  email: 'rider@redline.dev',
  headline: 'Senior Full Stack & Distributed Systems Engineer | Python • React • Go',
  phone: '+91 98765 43210',
  location: 'Bangalore, India',
  bio: 'High-octane software engineer who thrives on building low-latency distributed engines, crisp dark-mode interfaces, and high-throughput microservices. Passionate about café-racer mechanics and clean system architecture.',
  experienceYears: 6,
  skills: ['Python', 'FastAPI', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes', 'Go', 'Kafka', 'Framer Motion'],
  preferredJobTypes: ['Full Time', 'Remote'],
  preferredLocations: ['Bangalore, India', 'Remote (India)', 'Remote Global', 'Hyderabad, India'],
  expectedSalary: '₹28L - ₹40L',
  currentSalary: '₹22L',
  noticePeriod: '30 Days (Negotiable to Immediate)',
  githubUrl: 'https://github.com/redline-rider',
  linkedinUrl: 'https://linkedin.com/in/redline-rider',
  portfolioUrl: 'https://redline.dev/rider',
  resumeFileName: 'Vikram_Sharma_Senior_FullStack_Resume.pdf',
  resumeFileSize: '284 KB',
  resumeUpdatedAt: '2 days ago',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80'
};

export const INITIAL_USER_SETTINGS: UserSettings = {
  account: {
    fullName: 'Vikram "Rider" Sharma',
    email: 'rider@redline.dev',
    twoFactorEnabled: true
  },
  appearance: {
    theme: 'dark',
    reducedMotion: false,
    tachometerGaugeStyle: 'redline'
  },
  notifications: {
    emailAlerts: true,
    instantJobAlerts: true,
    applicationStageChange: true,
    weeklyCareerDigest: true,
    soundEffects: false
  },
  jobPreferences: {
    defaultLocation: 'Bangalore / Remote',
    remoteFirst: true,
    minSalaryLPA: 24,
    blacklistedCompanies: []
  }
};

export const ANALYTICS_MOCK_DATA = {
  jobsPerDay: [
    { date: 'Aug 05', jobs: 840, validated: 810 },
    { date: 'Aug 06', jobs: 920, validated: 890 },
    { date: 'Aug 07', jobs: 1100, validated: 1060 },
    { date: 'Aug 08', jobs: 980, validated: 950 },
    { date: 'Aug 09', jobs: 1250, validated: 1210 },
    { date: 'Aug 10', jobs: 1180, validated: 1140 },
    { date: 'Aug 11', jobs: 1340, validated: 1295 },
    { date: 'Aug 12', jobs: 1420, validated: 1380 },
    { date: 'Aug 13', jobs: 1280, validated: 1240 },
    { date: 'Aug 14', jobs: 1560, validated: 1510 },
    { date: 'Aug 15', jobs: 1390, validated: 1350 },
    { date: 'Aug 16', jobs: 1680, validated: 1630 },
    { date: 'Aug 17', jobs: 1840, validated: 1785 },
    { date: 'Aug 18', jobs: 1248, validated: 1210 }
  ],
  jobsByLocation: [
    { location: 'Bangalore', count: 4850 },
    { location: 'Remote (India)', count: 3420 },
    { location: 'Hyderabad', count: 2180 },
    { location: 'Pune', count: 1450 },
    { location: 'Delhi / NCR', count: 1280 },
    { location: 'Mumbai', count: 960 },
    { location: 'Chennai', count: 740 }
  ],
  jobsByCategory: [
    { name: 'Backend Engineering', value: 4200, color: '#B5121B' },
    { name: 'Full Stack', value: 3100, color: '#E53E3E' },
    { name: 'Frontend & UI', value: 2400, color: '#929292' },
    { name: 'AI / Machine Learning', value: 1850, color: '#780A10' },
    { name: 'DevOps & SRE', value: 1450, color: '#4A5568' },
    { name: 'Data Platform', value: 980, color: '#2D3748' }
  ],
  jobsBySource: [
    { source: 'TechBoards Global', jobs: 4820 },
    { source: 'DevHiring Hub', jobs: 3650 },
    { source: 'RemoteFoundry', jobs: 2190 },
    { source: 'AI/ML Registry', jobs: 1140 },
    { source: 'Public Boards', jobs: 680 }
  ],
  salaryDistribution: [
    { bracket: '₹6L - ₹12L', count: 1420 },
    { bracket: '₹12L - ₹20L', count: 3680 },
    { bracket: '₹20L - ₹32L', count: 4820 },
    { bracket: '₹32L - ₹45L', count: 2140 },
    { bracket: '₹45L - ₹65L+', count: 820 }
  ],
  experienceDemand: [
    { level: 'Fresher (0-1y)', count: 950 },
    { level: 'Junior (1-3y)', count: 2840 },
    { level: 'Mid-Level (3-5y)', count: 5460 },
    { level: 'Senior (5-8y)', count: 3820 },
    { level: 'Lead / Staff (8+y)', count: 1410 }
  ],
  applicationFunnel: [
    { stage: 'Saved', count: 42, color: '#929292' },
    { stage: 'Applied', count: 18, color: '#3182CE' },
    { stage: 'Interviewing', count: 6, color: '#FFB020' },
    { stage: 'Selected / Offer', count: 2, color: '#35C759' }
  ]
};
