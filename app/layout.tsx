import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Muminatou Barrow | Computer Engineer, QA and Product',
  description:
    'Portfolio of Muminatou Barrow, a Computer Engineering graduate working in Quality Assurance and Product, and learning cybersecurity.',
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
