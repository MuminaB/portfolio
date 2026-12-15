import { Status } from './types';

// PROJECTS
// To add a project: copy one block below, paste it inside the [ ] list, and edit it.
//   category: 'qa' | 'product' | 'cybersecurity'
//   status:   'completed' | 'in-progress' | 'planned'
//   link:     (optional) address of the GitHub repo or write-up
//   linkLabel:(optional) text for the link, e.g. 'View on GitHub'
// Only mark a project 'completed' once the work is finished and you can show it.
export type Category = 'qa' | 'product' | 'cybersecurity';

export const categoryLabels: Record<Category, string> = {
  qa: 'QA and Testing',
  product: 'Product and Business Analysis',
  cybersecurity: 'Cybersecurity',
};

export type Project = {
  title: string;
  category: Category;
  description: string;
  tools: string[];
  status: Status;
  link?: string;
  linkLabel?: string;
};

export const projects: Project[] = [
  {
    title: 'Security risk assessment',
    category: 'cybersecurity',
    description:
      'Identify the assets, threats and vulnerabilities of a small system, then rate and prioritise the risks.',
    tools: ['Google Sheets', 'Google Docs', 'NIST SP 800-30', 'NIST Cybersecurity Framework (CSF) 2.0', 'Draw\.io (diagrams.net)', 'GitHub'],
    status: 'in-progress',
  },

  /* Not started yet. Remove the comments lines to show these again.
  {
    title: 'Asset inventory',
    category: 'cybersecurity',
    description:
      'List the hardware, software and data in a sample environment and classify how critical each asset is.',
    tools: [],
    status: 'planned',
  },
  {
    title: 'Risk register',
    category: 'cybersecurity',
    description:
      'Record identified risks with their likelihood, impact, owner and planned treatment.',
    tools: [],
    status: 'planned',
  },
  {
    title: 'Security control assessment',
    category: 'cybersecurity',
    description:
      'Review a set of security controls against a recognised framework and document the gaps.',
    tools: [],
    status: 'planned',
  },
  {
    title: 'Vulnerability assessment exercise',
    category: 'cybersecurity',
    description:
      'Run a scan in a safe, authorised practice environment and document the findings and suggested fixes.',
    tools: [],
    status: 'planned',
  },
  */
];
