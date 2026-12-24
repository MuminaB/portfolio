import Section from './Section';
import ProfileLink from './ProfileLink';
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
          <ul>
            {roles.map((role) => (
              <li className="act-item" key={role.title + role.organisation}>
                <div className="act-head">
                  <div>
                    <p className="act-title">{role.title}</p>
                    <p className="act-org">{role.organisation}</p>
                  </div>
                  <span
                    className={
                      role.label === 'Current' ? 'chip chip-current' : 'chip'
                    }
                  >
                    {role.label}
                  </span>
                </div>
                {role.description && (
                  <p className="act-text">{role.description}</p>
                )}
                {role.details?.map((detail) => (
                  <p className="act-text" key={detail}>
                    {detail}
                  </p>
                ))}
                {role.links && role.links.length > 0 && (
                  <div className="act-links">
                    {role.links.map((link) => (
                      <ProfileLink
                        key={link.label}
                        label={link.label}
                        url={link.url}
                      />
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="subhead">Achievements</h3>
          <ul>
            {achievements.map((item) => (
              <li className="act-item" key={item.year + item.title}>
                <div className="act-head">
                  <div>
                    <p className="act-title">{item.title}</p>
                    <p className="act-org">{item.detail}</p>
                  </div>
                  <span className="chip">{item.year}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
 