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
  resumePdfUrl: '/assets/aistudio/Vikram_Bhandari_2026_d80618d3.pdf',
  social: {
    linkedin: 'https://www.linkedin.com/in/vikrambhandari1/',
    instagram:
      'https://www.instagram.com/vikrambhandari_?avpt=MTdkOGJvcDdoaTJmYw%3D%3D&utm_source=qr',
    x: 'https://x.com/bhandarivikram_?s=11',
    medium: 'https://medium.com/@vikrambhandari1',
  },
} as const;

export const PROJECTS: Project[] = [
  { id: 'security-place', title: 'Security Place' },
  { id: 'kept-health', title: "K'ept Health" },
  { id: 'tour-me-app', title: 'Tour Me App' },
  { id: 'maybeathome', title: 'MaybeAtHome' },
  { id: 'euclid-visionary-optics', title: 'Euclid & Visitionary Optics' },
];
