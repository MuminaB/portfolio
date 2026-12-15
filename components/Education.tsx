import Section from './Section';
import { education } from '../data/education';

export default function Education() {
  return (
    <Section id="education" title="Education and professional development">
      <ol className="timeline">
        {education.map((item) => (
          <li className="timeline-item" key={item.title}>
            <h3>{item.title}</h3>
            <p className="org">{item.institution}</p>
            {item.period && <p className="period">{item.period}</p>}
            {item.note && <p className="note">{item.note}</p>}
          </li>
        ))}
      </ol>
    </Section>
  );
}
