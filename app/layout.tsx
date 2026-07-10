import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://breakfreeindia.org'),
  title: {
    default: 'BREAKFREE — HIV & STI Awareness, Prevention & Support',
    template: '%s · BREAKFREE',
  },
  description:
    'A safe, stigma-free space for HIV & STI awareness, prevention and support. Supported by NACO and YRGCARE. Helpline 1097.',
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
