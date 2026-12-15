// LEADERSHIP AND EXTRACURRICULAR ACTIVITIES
export type Role = {
  title: string;
  organisation: string;
  label: string;
  description?: string;
  details?: string[];
};

export const roles: Role[] = [
  {
    title: 'Strategy & Innovation Lead',
    organisation: 'HackathonGirls',
    label: 'Current',
    description:
      'A community supporting women and girls in technology, encouraging their participation and growth in the field.',
    details: ['Helped organise an event from the start, and also acted as a coach.'],
  },
  {
    title: 'Secretary',
    organisation: 'Gambian Students Association, RMU',
    label: 'During university',
  },
  {
    title: 'IPRO',
    organisation: 'Gambian Students Association, RMU',
    label: 'During university',
  },
];

export type Achievement = { year: string; title: string; detail: string };

export const achievements: Achievement[] = [
  {
    year: '2020',
    title: 'Certificate of Excellence',
    detail: 'Team Gambia, FIRST Global Robotics Competition',
  },
  {
    year: '2021',
    title: 'Third Place, Health Category',
    detail: 'Team Gambia, FIRST Global Robotics Competition',
  },
];
