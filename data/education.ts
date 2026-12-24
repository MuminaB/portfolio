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
    note: 'Supported by the Gambia Government Scholars Engineering Awards.',
  },
  {
    title: 'Introduction to Software Engineering',
    institution: 'ALX Africa',
    period: 'October 2023 – March 2024',
  },
];
 