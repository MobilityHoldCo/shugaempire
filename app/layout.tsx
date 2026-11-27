import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CursorFollower from '@/components/CursorFollower';
import ScrollProgress from '@/components/ScrollProgress';
import SmoothScroll from '@/components/SmoothScroll';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://shugaempire.com';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    template: '%s | SHUGA Empire HoldCo',
    default: 'SHUGA Empire HoldCo | Building the Future of Mobility in Nigeria',
  },
  description:
    'SHUGA Empire HoldCo connects vehicle ownership (SHUGA FLEET), ride-hailing (Shuga Ride) and solar-powered EV charging (Shuga Energy) into one Nigerian mobility ecosystem.',
  keywords: [
    'mobility Nigeria',
    'electric vehicles Nigeria',
    'EV charging Nigeria',
    'ride-hailing Nigeria',
    'SHUGA FLEET',
    'Shuga Ride',
    'Shuga Energy',
    'SHUGA Empire HoldCo',
    'SHUGA Empire',
    'Shuga Empire',
    'ShugaEmpire',
    'solar EV charging',
    'Nigerian mobility ecosystem',
    'buy car Nigeria',
    'EV subscription Nigeria',
  ],
  authors: [{ name: 'SHUGA Empire HoldCo', url: BASE_URL }],
  creator: 'SHUGA Empire HoldCo',
  publisher: 'SHUGA Empire HoldCo',
  category: 'Technology',
  classification: 'Mobility / Transportation / Electric Vehicles',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.png', type: 'image/png' },
    ],
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
  openGraph: {
    title: 'SHUGA Empire HoldCo | Building the Future of Mobility in Nigeria',
    description:
      'Vehicle ownership, ride-hailing and solar-powered EV charging: one connected mobility ecosystem built for Nigeria.',
    url: BASE_URL,
    siteName: 'SHUGA Empire HoldCo',
    type: 'website',
    locale: 'en_NG',
    images: [
      {
        url: '/text logo with icon.jpeg',
        width: 1200,
        height: 630,
        alt: 'SHUGA Empire HoldCo: Future of Mobility in Nigeria',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SHUGA Empire HoldCo | Building the Future of Mobility in Nigeria',
    description:
      'Vehicle ownership, ride-hailing and solar-powered EV charging: one connected mobility ecosystem built for Nigeria.',
    images: ['/text logo with icon.jpeg'],
    creator: '@shugaempire',
    site: '@shugaempire',
  },
  alternates: {
    canonical: BASE_URL,
  },
  verification: {
    // Add your Google Search Console / Bing verification tokens here when ready
    // google: 'YOUR_GOOGLE_VERIFICATION_TOKEN',
    // bing: 'YOUR_BING_VERIFICATION_TOKEN',
  },
};

const MAINTENANCE_MODE = true;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  if (MAINTENANCE_MODE) {
    return (
      <html lang="en">
        <head>
          <meta charSet="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>Shuga Empire – Under Maintenance</title>
          <style
            dangerouslySetInnerHTML={{
              __html: `
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body {
                  min-height: 100vh;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  background: #0a0a0a;
                  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
                  color: #fff;
                  overflow: hidden;
                }
                body::before {
                  content: '';
                  position: fixed;
                  inset: 0;
                  background: radial-gradient(ellipse 80% 60% at 50% 0%, rgba(255,165,0,0.12) 0%, transparent 70%);
                  pointer-events: none;
                }
                .maint-container {
                  text-align: center;
                  padding: 2rem;
                  max-width: 560px;
                  position: relative;
                  z-index: 1;
                }
                .maint-logo {
                  font-size: 2rem;
                  font-weight: 800;
                  letter-spacing: -0.02em;
                  margin-bottom: 2.5rem;
                  background: linear-gradient(135deg, #f59e0b, #fbbf24);
                  -webkit-background-clip: text;
                  -webkit-text-fill-color: transparent;
                  background-clip: text;
                }
                .maint-gear {
                  font-size: 3.5rem;
                  animation: spin 8s linear infinite;
                  display: inline-block;
                  margin-bottom: 1.5rem;
                  filter: drop-shadow(0 0 20px rgba(251,191,36,0.5));
                }
                @keyframes spin {
                  from { transform: rotate(0deg); }
                  to   { transform: rotate(360deg); }
                }
                .maint-title {
                  font-size: clamp(1.6rem, 5vw, 2.4rem);
                  font-weight: 700;
                  margin-bottom: 1rem;
                  line-height: 1.2;
                }
                .maint-text {
                  color: #9ca3af;
                  font-size: 1.05rem;
                  line-height: 1.7;
                  margin-bottom: 2rem;
                }
                .maint-badge {
                  display: inline-block;
                  background: rgba(251,191,36,0.1);
                  border: 1px solid rgba(251,191,36,0.3);
                  color: #fbbf24;
                  padding: 0.4rem 1.2rem;
                  border-radius: 999px;
                  font-size: 0.85rem;
                  font-weight: 600;
                  letter-spacing: 0.05em;
                  text-transform: uppercase;
                }
              `,
            }}
          />
        </head>
        <body>
          <div className="maint-container">
            <div className="maint-logo">Shuga Empire</div>
            <div className="maint-gear">⚙️</div>
            <h1 className="maint-title">We&apos;ll be back soon</h1>
            <p className="maint-text">
              Our site is currently undergoing scheduled maintenance.
              <br />
              We&apos;re working hard to improve your experience.
            </p>
            <span className="maint-badge">🔧 Maintenance in Progress</span>
          </div>
        </body>
      </html>
    );
  }

  return (
    <html lang="en" style={{ backgroundColor: '#000000', color: '#ffffff' }}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <style
          dangerouslySetInnerHTML={{
            __html: `
              html, body {
                background-color: #000000 !important;
                color: #ffffff !important;
                margin: 0;
                padding: 0;
                font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
                -webkit-font-smoothing: antialiased;
                -moz-osx-font-smoothing: grayscale;
                min-height: 100vh;
              }
              a {
                color: inherit;
                text-decoration: none;
              }
              img, video {
                max-width: 100%;
                height: auto;
              }
              button {
                font-family: inherit;
              }
            `,
          }}
        />
      </head>
      <body style={{ backgroundColor: '#000000', color: '#ffffff', margin: 0, minHeight: '100vh' }}>
        <div className="noise-overlay" aria-hidden="true" />
        <CursorFollower />
        <ScrollProgress />
        <SmoothScroll>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
