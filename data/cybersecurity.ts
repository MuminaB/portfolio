import { Status } from './types';

// COURSES AND CERTIFICATIONS
// When you finish Course 2, change its status from 'in-progress' to 'completed'.
// When you start a new course, copy one block, edit it, and set the status.
export type Course = {
  title: string;
  provider: string;
  note?: string;
  status: Status;
};

export const courses: Course[] = [
  {
    title: 'Introduction to Cybersecurity',
    provider: 'Cisco',
    status: 'completed',
  },
  {
    title: 'Introduction to Cybersecurity module',
    provider: 'Google Cybersecurity Certificate',
    status: 'completed',
  },
  {
    title: 'Course 2: Play It Safe',
    provider: 'Google Cybersecurity Certificate',
    note: 'Foundational security concepts and security controls.',
    status: 'in-progress',
  },
];

// AREAS OF INTEREST
export const interests: string[] = [
  'IT security',
  'Governance, Risk and Compliance (GRC)',
  'Security risk assessments',
  'Secure systems and infrastructure',
  'Security testing',
  'Understanding vulnerabilities and security controls',
];

// export const focusNote =
//   'I want to build practical cybersecurity skills while keeping coding requirements manageable.';
