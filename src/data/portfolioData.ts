export interface CaseStudySection {
  id: string;
  title: string;
  content: string;
}

export interface Project {
  id: string;
  title: string;
  sections?: CaseStudySection[];
}

export const DESIGNER_INFO = {
  name: 'Vikram Bhandari',
  email: 'connect2vikrambhandari@gmail.com',
  resumePdfUrl: '/assets/aistudio/Vikram_Bhandari_2027_9c05cec8.pdf',
  social: {
    linkedin: 'https://www.linkedin.com/in/vikrambhandari1/',
    x: 'https://x.com/vikram_atd?s=11',
    medium: 'https://medium.com/@vikrambhandari1',
  },
} as const;

export const PROJECTS: Project[] = [
  { id: 'security-place', title: 'Security Place' },
  { id: 'euclid-visionary-optics', title: 'Euclid & Visionary Optics' },
  { id: 'kept-health', title: "K'ept Health" },
  { id: 'tour-me-app', title: 'Braided AI' },
  { id: 'maybeathome', title: 'Redesigns' },
];
