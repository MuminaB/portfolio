// Professional experience, most recent first.
//
// Each entry needs: role, organisation, label.
// OPTIONAL extras (leave out if you prefer to keep things short):
//   period:  'October 2025 – Present'
//   details: ['One thing you did', 'Another thing you did']
// Anything you add is shown automatically on the site.
export type ExperienceItem = {
  role: string;
  organisation: string;
  label: string;
  period?: string;
  details?: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: 'QA Engineer',
    organisation: 'PayConnect Ltd.',
    label: 'Current',
  },
  {
    role: 'Junior Product Manager',
    organisation: 'Forté Innovations Ltd.',
    label: 'Previous',
  },
  {
    role: 'RPA Unit Intern',
    organisation: 'Enterprise Computing Ltd, Ghana',
    label: 'Internship',
  },
  {
    role: 'IT Intern',
    organisation: 'Gambia International Airlines, IT Unit',
    label: 'Internship',
  },
];
