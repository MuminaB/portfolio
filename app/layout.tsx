import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  // TODO: after your first deploy, replace this with your real site address
  // (Vercel shows it on your project page), for example https://muminatou.vercel.app
  metadataBase: new URL('https://muminatou-portfolio.vercel.app/'),
  title: 'Muminatou Barrow | Computer Engineer, QA and Product',
  description:
    'Portfolio of Muminatou Barrow, a Computer Engineering graduate working in Quality Assurance and Product, and learning cybersecurity.',
  openGraph: {
    title: 'Muminatou Barrow',
    description:
      'Quality Assurance, product work, and a growing path into cybersecurity.',
    type: 'website',
    siteName: 'Muminatou Barrow',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
