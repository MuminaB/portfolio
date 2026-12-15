// EDUCATION AND PROFESSIONAL DEVELOPMENT
// period and note are optional.
export type EducationItem = {
  title: string;
  institution: string;
  period?: string;
  note?: string;
};

export const education: EducationItem[] = [
  {
    title: 'BSc Computer Engineering',
    institution: 'Regional Maritime University, Ghana',
    period: 'January 2022 – June 2025',
  },
  {
    title: 'Gambia Government Scholars Engineering Awards',
    institution: 'Regional Maritime University, Ghana',
    note: 'Awarded to pursue the BSc in Computer Engineering.',
  },
  {
    title: 'Introduction to Software Engineering',
    institution: 'ALX Africa',
    period: 'October 2023 – March 2024',
  },
];
