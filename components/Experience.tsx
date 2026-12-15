import Section from './Section';
import { experience } from '../data/experience';

export default function Experience() {
  return (
    <Section
      id="experience"
      title="Professional experience"
      intro="Where I've worked so far, most recent first."
      tone="soft"
    >
      <ol className="timeline">
        {experience.map((item) => (
          <li className="timeline-item" key={item.role + item.organisation}>
            <div className="timeline-head">
              <h3>{item.role}</h3>
              <span
                className={
                  item.label === 'Current' ? 'chip chip-current' : 'chip'
                }
              >
                {item.label}
              </span>
            </div>
            <p className="org">{item.organisation}</p>
            {item.period && <p className="period">{item.period}</p>}
            {item.details && item.details.length > 0 && (
              <ul className="bullets">
                {item.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
