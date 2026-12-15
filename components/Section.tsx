import { ReactNode } from 'react';

type Props = {
  id: string;
  title: string;
  intro?: string;
  tone?: 'plain' | 'soft' | 'gradient' | 'hero';
  children: ReactNode;
};

// Every section on the page uses this wrapper, so spacing and headings stay consistent.
export default function Section({
  id,
  title,
  intro,
  tone = 'plain',
  children,
}: Props) {
  return (
    <section id={id} className={`section section-${tone}`}>
      <div className="container">
        <div className="section-head">
          <h2>{title}</h2>
          {intro && <p className="section-intro">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
