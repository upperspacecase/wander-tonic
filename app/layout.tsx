import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Wander Tonic — The anti-focus afternoon drink',
  description:
    'The anti-focus afternoon drink that puts 20 minutes between you and your next prompt. For designers, founders, writers, and senior engineers who reach for Claude after four minutes of thinking.',
  openGraph: {
    title: 'Wander Tonic — The anti-focus afternoon drink',
    description:
      'Pour at 3pm. The 20-minute timer starts. No tabs, no prompts. The thought you would have outsourced shows up on its own.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
