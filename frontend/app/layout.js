import { Anek_Latin, Kalam } from 'next/font/google';
import { site } from '../content/site.js';
import { absoluteUrl } from '../lib/urls.js';
import './globals.css';

const anek = Anek_Latin({ subsets: ['latin'], axes: ['wdth'], variable: '--font-anek' });
const kalam = Kalam({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-kalam' });

export const metadata = {
  metadataBase: new URL(absoluteUrl('/')),
  title: site.title,
  description: site.description,
};
export const viewport = { themeColor: '#F9B418' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${anek.variable} ${kalam.variable}`}>
      <body>{children}</body>
    </html>
  );
}
