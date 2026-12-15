import Section from './Section';
import { skillGroups } from '../data/skills';

export default function Skills() {
  return (
    <Section id="skills" title="Skills" tone="soft">
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-group" key={group.title}>
            <h3>{group.title}</h3>
            <ul>
              {group.skills.map((skill) => (
                <li key={skill.name}>
                  {skill.name}
                  {skill.note && <span className="tag">{skill.note}</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
