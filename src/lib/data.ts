import type { Application, Job, Project, TrendingSkill, ApplicationStatusBreakdown, ApplicationTrend } from './types';

export const analytics = {
  totalApplications: 125,
  interviews: 42,
  offers: 15,
  offerRate: 12,
};

export const trendingSkills: TrendingSkill[] = [
  { skill: 'Quantum ML', value: 98 },
  { skill: 'Qiskit', value: 86 },
  { skill: 'Cirq', value: 75 },
  { skill: 'Cryogenics', value: 60 },
  { skill: 'Photonics', value: 55 },
  { skill: 'Simulation', value: 40 },
];

export const applicationStatusBreakdown: ApplicationStatusBreakdown[] = [
    { status: 'Active', value: 45, fill: 'var(--color-active)' },
    { status: 'In Progress', value: 30, fill: 'var(--color-in-progress)' },
    { status: 'Rejected', value: 25, fill: 'var(--color-rejected)' },
    { status: 'Offered', value: 15, fill: 'var(--color-offered)' },
];

export const applicationTrends: ApplicationTrend[] = [
    { month: 'Jan', applications: 10 },
    { month: 'Feb', applications: 25 },
    { month: 'Mar', applications: 40 },
    { month: 'Apr', applications: 30 },
    { month: 'May', applications: 50 },
    { month: 'Jun', applications: 45 },
]


export const applications: Application[] = [
  { id: '1', company: 'QuantumLeap', role: 'Quantum Engineer', dateApplied: '2024-05-01', status: 'In Progress' },
  { id: '2', company: 'DeepMind', role: 'AI Research Scientist', dateApplied: '2024-05-03', status: 'Active' },
  { id: '3', company: 'Rigetti', role: 'Hardware Engineer', dateApplied: '2024-04-28', status: 'Rejected' },
  { id: '4', company: 'PsiQuantum', role: 'Photonics Specialist', dateApplied: '2024-04-25', status: 'Offered' },
  { id: '5', company: 'Xanadu', role: 'Quantum Software Dev', dateApplied: '2024-05-10', status: 'Active' },
  { id: '6', company: 'IBM Quantum', role: 'Research Intern', dateApplied: '2024-05-12', status: 'In Progress' },
];

export const jobs: Job[] = [
  {
    "id": "1",
    "company": "IBM",
    "category": "Research",
    "role": "IBM Quantum Developer Advocate EMEA",
    "level": "Professional",
    "location": "Multiple Cities",
    "link": "https://ibmglobal.avature.net/en_IN/careers/JobDetail?jobId=50523&source=WEB_Search_INDIA",
    "keywords": ["Research", "Developer Advocate"]
  },
  {
    "id": "2",
    "company": "IBM",
    "category": "Infrastructure & Technology",
    "role": "IBM Quantum Partner Engagement Lead",
    "level": "Professional",
    "location": "Bucharest, RO",
    "link": "https://ibmglobal.avature.net/en_IN/careers/JobDetail?jobId=49497&source=WEB_Search_INDIA",
    "keywords": ["Infrastructure", "Partnerships"]
  },
  {
    "id": "3",
    "company": "IBM",
    "category": "Product Management",
    "role": "Quantum Engagement Lead, Channel Partnerships",
    "level": "Professional",
    "location": "Multiple Cities",
    "link": "https://ibmglobal.avature.net/en_IN/careers/JobDetail?jobId=51935&source=WEB_Search_INDIA",
    "keywords": ["Product Management", "Partnerships"]
  },
  {
    "id": "4",
    "company": "IBM",
    "category": "Infrastructure & Technology",
    "role": "Writer – Quantum Computing Web and Product",
    "level": "Professional",
    "location": "Multiple Cities",
    "link": "https://ibmglobal.avature.net/en_IN/careers/JobDetail?jobId=53644&source=WEB_Search_INDIA",
    "keywords": ["Content", "Writing", "Quantum"]
  },
  {
    "id": "5",
    "company": "IBM",
    "category": "Infrastructure & Technology",
    "role": "Quantum Performance Engineer",
    "level": "Professional",
    "location": "Yorktown Heights, US",
    "link": "https://ibmglobal.avature.net/en_IN/careers/JobDetail?jobId=45819&source=WEB_Search_INDIA",
    "keywords": ["Performance", "Engineer"]
  },
  {
    "id": "6",
    "company": "IBM",
    "category": "Research",
    "role": "Quantum Coherence Physicist",
    "level": "Professional",
    "location": "Yorktown Heights, US",
    "link": "https://ibmglobal.avature.net/en_IN/careers/JobDetail?jobId=51689&source=WEB_Search_INDIA",
    "keywords": ["Physics", "Coherence", "Research"]
  },
  {
    "id": "7",
    "company": "IBM",
    "category": "Research",
    "role": "Quantum Mechanical Scientist",
    "level": "Entry Level",
    "location": "Yorktown Heights, US",
    "link": "https://ibmglobal.avature.net/en_IN/careers/JobDetail?jobId=47544&source=WEB_Search_INDIA",
    "keywords": ["Research", "Scientist", "Mechanical"]
  },
  {
    "id": "8",
    "company": "IBM",
    "category": "Research",
    "role": "Quantum Demonstration Experimentalist",
    "level": "Professional",
    "location": "Multiple Cities",
    "link": "https://ibmglobal.avature.net/en_IN/careers/JobDetail?jobId=44269&source=WEB_Search_INDIA",
    "keywords": ["Research", "Experimentalist"]
  },
  {
    "id": "9",
    "company": "IBM",
    "category": "Infrastructure & Technology",
    "role": "Cryogenic Assembly Engineer",
    "level": "Entry Level",
    "location": "POUGHKEEPSIE, US",
    "link": "https://ibmglobal.avature.net/en_IN/careers/JobDetail?jobId=40918&source=WEB_Search_INDIA",
    "keywords": ["Cryogenics", "Hardware", "Assembly"]
  },
  {
    "id": "10",
    "company": "IBM",
    "category": "Enterprise Operations",
    "role": "Social Media Manager",
    "level": "Professional",
    "location": "Multiple Cities",
    "link": "https://ibmglobal.avature.net/en_IN/careers/JobDetail?jobId=49095&source=WEB_Search_INDIA",
    "keywords": ["Social Media", "Marketing"]
  }
];


export const projects: Project[] = [
  { id: 'p1', name: 'Quantum Algorithm Simulator', description: 'Develop a simulator for novel quantum algorithms.', company: 'QuantumLeap', image: 'https://picsum.photos/400/200?random=1', dataAiHint: 'quantum circuit' },
  { id: 'p2', name: 'AI-Powered Drug Discovery', description: 'Use deep learning to identify potential new drug candidates.', company: 'Innovatech', image: 'https://picsum.photos/400/200?random=2', dataAiHint: 'ai drug' },
  { id: 'p3', name: 'Next-Gen Photonic Chips', description: 'Design and test next-generation photonic integrated circuits.', company: 'PsiQuantum', image: 'https://picsum.photos/400/200?random=3', dataAiHint: 'photonics chip' },
  { id: 'p4', name: 'Computer Vision for Retail', description: 'Build a computer vision system for automated checkout.', company: 'AI Forge', image: 'https://picsum.photos/400/200?random=4', dataAiHint: 'computer vision' },
];
