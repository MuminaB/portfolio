type Props = {
  label: string;
  url: string;
  variant?: 'text' | 'primary' | 'secondary';
};

// Shows a real link when a web address is provided in data/site.ts,
// and a "link coming soon" note when it is still empty.
export default function ProfileLink({ label, url, variant = 'text' }: Props) {
  const className = variant === 'text' ? 'text-link' : `btn btn-${variant}`;

  if (!url) {
    return (
      <span
        className={`${className} is-placeholder`}
        title="Add this link in data/site.ts"
      >
        {label} (link coming soon)
      </span>
    );
  }

  return (
    <a className={className} href={url} target="_blank" rel="noopener noreferrer">
      {label}
    </a>
  );
}
