// LEADERSHIP AND EXTRACURRICULAR ACTIVITIES
export type Role = {
  title: string;
  organisation: string;
  label: string;
  description?: string;
  details?: string[];
  links?: { label: string; url: string }[];
};

export const roles: Role[] = [
  {
    title: 'Strategy & Innovation Lead',
    organisation: 'HackathonGirls',
    label: 'Current',
    description:
      'A community supporting women and girls in technology, encouraging their participation and growth in the field.',
    details: ['Helped organise an event from the start, and also acted as a coach.'],
    // Paste the full web addresses between the quotes.
    links: [
      { label: 'HackathonGirls main page', url: 'https://www.hackathongirls.org/' },
      { label: 'Event page', url: 'https://workshop.hackathongirls.org/' },
    ],
  },
  {
    title: 'Secretary',
    organisation: 'Gambian Students Association, RMU',
    label: 'During university',
  },
  {
    title: 'Executive roles',
    organisation: 'IPRO',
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
 