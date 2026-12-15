import Section from './Section';
import ProjectList from './ProjectList';

export default function Projects() {
  return (
    <Section
      id="projects"
      title="Projects"
      intro="Each project is labelled as completed, in progress or planned, so you can see exactly where it stands."
    >
      <ProjectList />
    </Section>
  );
}
