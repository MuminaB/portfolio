import Section from './Section';
import { roles, achievements } from '../data/activities';

export default function Activities() {
  return (
    <Section
      id="activities"
      title="Leadership and extracurricular activities"
      tone="soft"
    >
      <div className="grid-2">
        <div>
          <h3 className="subhead">Leadership and volunteering</h3>
          <ul className="rows">
            {roles.map((role) => (
              <li className="row" key={role.title + role.organisation}>
                <div>
                  <p className="row-title">{role.title}</p>
                  <p className="row-sub">{role.organisation}</p>
                  {role.description && (
                    <p className="row-note">{role.description}</p>
                  )}
                  {role.details && role.details.length > 0 && (
                    <ul className="bullets row-bullets">
                      {role.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  )}
                </div>
                <span
                  className={
                    role.label === 'Current' ? 'chip chip-current' : 'chip'
                  }
                >
                  {role.label}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="subhead">Achievements</h3>
          <ul className="rows">
            {achievements.map((item) => (
              <li className="row" key={item.year + item.title}>
                <div>
                  <p className="row-title">{item.title}</p>
                  <p className="row-sub">{item.detail}</p>
                </div>
                <span className="chip">{item.year}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
