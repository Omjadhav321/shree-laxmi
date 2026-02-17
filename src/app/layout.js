import './globals.css';
import { Playfair_Display, Inter } from 'next/font/google';

const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-serif' });
const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata = {
  title: 'SHREE LAXMI | Creative Agency',
  description: 'Transforming ideas into elegant solutions. We build brands, websites, and digital products.',
  keywords: ['creative agency', 'web design', 'branding', 'digital marketing', 'app development'],
  openGraph: {
    title: 'SHREE LAXMI | Creative Agency',
    description: 'Transforming ideas into elegant solutions.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
