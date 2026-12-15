import Section from './Section';
import ProfileLink from './ProfileLink';
import { site } from '../data/site';

export default function Contact() {
  return (
    <Section id="contact" title="Contact" tone="hero">
      <p className="prose-line">
        If you'd like to talk about quality assurance, product work or
        cybersecurity, you're welcome to connect with me on LinkedIn.
      </p>
      <div className="contact-actions">
        <ProfileLink label="LinkedIn" url={site.linkedin} variant="primary" />
        <ProfileLink label="GitHub" url={site.github} variant="secondary" />
      </div>
    </Section>
  );
}
