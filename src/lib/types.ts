export type NavItem = {
  title: string;
  href: string;
  icon: React.ElementType;
  disabled?: boolean;
};

export type Application = {
  id: string;
  company: string;
  role: string;
  dateApplied: string;
  status: 'Active' | 'In Progress' | 'Rejected' | 'Offered';
};

export type Job = {
  id: string;
  company: string;
  role: string;
  location: string;
  keywords: string[];
  category: string;
  level: string;
  link: string;
};

export type Project = {
  id: string;
  name: string;
  description: string;
  company: string;
  image: string;
  dataAiHint: string;
};

export type TrendingSkill = {
  skill: string;
  value: number;
};

export type ApplicationStatusBreakdown = {
    status: string;
    value: number;
    fill: string;
}

export type ApplicationTrend = {
    month: string;
    applications: number;
}
