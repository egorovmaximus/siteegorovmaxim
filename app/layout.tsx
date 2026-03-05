import type { Metadata } from 'next';
import './globals.css';
import { siteConfig } from '../lib/siteconfig';

export const metadata: Metadata = {
  title: siteConfig.name,
  description: siteConfig.about.value,
};

export default function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props;

  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
