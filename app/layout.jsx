import './styles/base.css';
import './styles/noire.css';
import './styles/nx.css';
import './styles/theme-variables.css';
import './styles/fixes.css';
import './styles/stack-cards.css';
import ThemeScripts from '@/components/ThemeScripts';
import { img } from '@/lib/images';
import siteConfig from '@/site.config';

export const metadata = {
  title: 'The Coffee Town · Coffee Estate Homestay, Chikmagalur',
  description: 'A 4th-generation coffee estate homestay near Mullayanagiri, Chikmagalur.',
  icons: { icon: '/images/the-coffee-town-emblem.png' },
};
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#0d0c0a' };

// Same start-up script as the Shopify theme (snippets/nx-head.liquid)
const headScript = "document.documentElement.classList.add('nx-js');\n  try { if (sessionStorage.getItem('nx-arrival')) { document.documentElement.classList.add('nx-arrival'); sessionStorage.removeItem('nx-arrival'); } } catch (e) {}";
const waScript = 'window.nxWA = ' + JSON.stringify({ n: siteConfig.whatsapp.replace(/\D/g, ''), m: siteConfig.whatsappMessage }) +
  '; window.siteConfig = ' + JSON.stringify({ email: siteConfig.email, formspreeId: siteConfig.formspreeId, googleSheetUrl: siteConfig.googleSheetUrl || '' }) + ';';

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,400&family=Cormorant:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500&family=Jost:wght@200;300;400;500&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
      </head>
      <body className="nx-body page-width-narrow card-hover-effect-none" suppressHydrationWarning>
        <a className="skip-to-content-link button-secondary" href="#MainContent">Skip to content</a>
        <script dangerouslySetInnerHTML={{ __html: waScript }} />
        <div className="nx-cursor-preview" aria-hidden="true"><img alt="" /></div>
        <div className="page-wrapper">{children}</div>
        <ThemeScripts />
      </body>
    </html>
  );
}
