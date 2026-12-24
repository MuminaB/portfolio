import Section from './Section';
import StatusChip from './StatusChip';
import { courses, interests, /*focusNote */} from '../data/cybersecurity';
import { projects } from '../data/projects';
import { Status } from '../data/types';

const count = (items: { status: Status }[], status: Status) =>
  items.filter((item) => item.status === status).length;

// A simple segmented bar plus a text summary (the text is what screen readers use).
function ProgressRow({
  label,
  items,
}: {
  label: string;
  items: { status: Status }[];
}) {
  const completed = count(items, 'completed');
  const inProgress = count(items, 'in-progress');
  const planned = count(items, 'planned');
  const summary = `${completed} completed, ${inProgress} in progress, ${planned} planned`;

  return (
    <div className="progress">
      <p className="progress-label">{label}</p>
      <div className="bar" aria-hidden="true">
        {completed > 0 && (
          <span className="seg seg-completed" style={{ flexGrow: completed }} />
        )}
        {inProgress > 0 && (
          <span
            className="seg seg-in-progress"
            style={{ flexGrow: inProgress }}
          />
        )}
        {planned > 0 && (
          <span className="seg seg-planned" style={{ flexGrow: planned }} />
        )}
      </div>
      <p className="progress-text">{summary}</p>
    </div>
  );
}

export default function CyberJourney() {
  const cyberProjects = projects.filter((p) => p.category === 'cybersecurity');
  const finishedProjects = count(cyberProjects, 'completed');
  const currentCourse = courses.find((c) => c.status === 'in-progress');

  return (
    <Section
      id="cybersecurity"
      title="My cybersecurity journey"
      intro="I'm learning cybersecurity on purpose and step by step. This section shows what I've completed, what I'm studying now, and what I plan to build. It's a learning journey, not a list of credentials."
      tone="gradient"
    >
      <div className="grid-2">
        <div className="panel">
          <h3>Learning and certifications</h3>
          <ul className="rows">
            {courses.map((course) => (
              <li className="row" key={course.provider + course.title}>
                <div>
                  <p className="row-title">{course.title}</p>
                  <p className="row-sub">{course.provider}</p>
                  {course.note && <p className="row-note">{course.note}</p>}
                </div>
                <StatusChip status={course.status} />
              </li>
            ))}
          </ul>
        </div>

        <div className="panel">
          <h3>Areas of interest</h3>
          <ul className="bullets">
            {interests.map((interest) => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>
          {/* <p className="panel-note">{focusNote}</p> */}
        </div>

        <div className="panel">
          <h3>Practical projects</h3>
          <p className="panel-note">
            {finishedProjects === 0
            ? "No security projects completed yet. Here's what I'm working on:"
              : `${finishedProjects} security project(s) completed so far. The full list:`}
          </p>
          <ul className="rows">
            {cyberProjects.map((project) => (
              <li className="row" key={project.title}>
                <p className="row-title">{project.title}</p>
                <StatusChip status={project.status} />
              </li>
            ))}
          </ul>
        </div>

        <div className="panel">
          <h3>Learning progress</h3>
          <ProgressRow label="Courses" items={courses} />
          <ProgressRow label="Projects" items={cyberProjects} />
          {currentCourse && (
            <p className="panel-note">
              Currently studying: {currentCourse.provider}, {currentCourse.title}.
            </p>
          )}
        </div>
      </div>
    </Section>
  );
}
