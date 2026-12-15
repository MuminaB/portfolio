// SKILLS
// Add a skill by adding a line to a group. Add  note: 'learning'  to show a small tag.
// No proficiency levels are shown.
export type Skill = { name: string; note?: string };
export type SkillGroup = { title: string; skills: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    title: 'Quality Assurance and Testing',
    skills: [
      { name: 'Manual Testing' },
      { name: 'Test Case Development' },
      { name: 'User Acceptance Testing' },
      { name: 'Python' },
      { name: 'pytest' },
      { name: 'Playwright' },
    ],
  },
  {
    title: 'Product Management and Business Analysis',
    skills: [
      { name: 'Requirements Gathering' },
      { name: 'Workflow Documentation' },
      { name: 'Business Requirements' },
      { name: 'UAT Planning' },
      { name: 'Product Documentation' },
    ],
  },
  {
    title: 'Cybersecurity Foundations',
    skills: [
      { name: 'Cybersecurity Fundamentals' },
      { name: 'Security Controls' },
      { name: 'Security Awareness' },
      { name: 'Governance, Risk and Compliance', note: 'learning' },
      { name: 'Security Risk Assessment', note: 'developing' },
    ],
  },
  {
    title: 'Technical Skills',
    skills: [
      { name: 'Python' },
      { name: 'MySQL' },
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'Flask' },
      { name: 'Power Automate' },
    ],
  },
];
