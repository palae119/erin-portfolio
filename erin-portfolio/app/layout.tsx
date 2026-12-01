import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Erin — Palae Thwe | Graphic Design Portfolio', template: '%s | Erin · Palae Thwe' },
  description: 'Packaging, visual identities, illustration and experimental posters by graphic designer Palae Thwe.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}<script src="/interactions.js" defer /></body></html>;
}
