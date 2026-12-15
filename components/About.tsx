import Section from './Section';

// To change this text, edit the paragraphs below. Each line is one paragraph.
const paragraphs = [
  "I'm a Computer Engineering graduate from The Gambia. My interest in technology started with robotics and engineering activities, and I went on to study Computer Engineering at the Regional Maritime University in Ghana, completing my BSc in 2025.",
  "Through internships and then professional roles, I've worked across IT, automation, product and quality assurance. Working with product requirements and testing has taught me to look closely at how a product is meant to behave, and whether it actually does.",
  "I'm interested in understanding systems from two angles: whether they work as intended, and whether they are secure and reliable. The second angle is why I've started learning cybersecurity. I'm still early on that path, and I'm taking it step by step with a focus on practical skills.",
  "I keep learning alongside my work. I've completed Cisco's Introduction to Cybersecurity and I'm progressing through the Google Cybersecurity Certificate, and I update this site as I go.",
];

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="prose">
        {paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
    </Section>
  );
}
