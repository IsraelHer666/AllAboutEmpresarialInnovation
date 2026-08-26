import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata = {
  title: 'Proyecto Integrador, Innovacion Empresarial',
  description: 'Single Page Application interactiva con los 6 módulos temáticos académicos: PNL, Oportunidades de Innovación, Estrategia Tecnológica, Metodología TRIZ, Modelos de Negocio y Plan de Negocios.',
  keywords: ['PNL', 'Innovación', 'TRIZ', 'Estrategia Tecnológica', 'Modelos de Negocio', 'Plan de Negocios', 'Next.js', 'Framer Motion'],
  authors: [{ name: 'Proyecto Integrador' }],
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${inter.variable} dark scroll-smooth`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-[#07070a] text-gray-100 antialiased selection:bg-purple-500/30 selection:text-purple-200">
        {children}
      </body>
    </html>
  );
}
