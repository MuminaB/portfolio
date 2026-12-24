import Image from 'next/image';
import { site } from '../data/site';
import ProfileLink from './ProfileLink';

export default function Hero() {
  const initials = site.name
    .split(' ')
    .map((part) => part[0])
    .join('');

  return (
    <section id="home" className="hero">
      <div className="container hero-inner">
        <div className="photo">
          {site.photo ? (
            <Image
              src={site.photo}
              alt={`Photo of ${site.name}`}
              fill
              sizes="(max-width: 860px) 260px, 320px"
              priority
            />
          ) : (
            <span aria-hidden="true">{initials}</span>
          )}
        </div>

        <div className="hero-text">
          <h1>{site.name}</h1>
          <p className="headline">{site.headline}</p>
          <p className="hero-intro">{site.intro}</p>

          <div className="hero-actions">
            <a className="btn btn-primary" href={site.cvFile} download>
              Download CV
            </a>
            <a className="btn btn-secondary" href="#contact">
              Contact me
            </a>
          </div>

          <div className="hero-links">
            <ProfileLink label="LinkedIn" url={site.linkedin} />
            <ProfileLink label="GitHub" url={site.github} />
          </div>
        </div>
      </div>
    </section>
  );
}
