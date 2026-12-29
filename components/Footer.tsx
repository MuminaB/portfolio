import { site } from '../data/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <p>Last updated {site.lastUpdated}</p>
      </div>
    </footer>
  );
}
