export const metadata = {
  title: 'Shuga Empire – Under Maintenance',
}

export default function MaintenancePage() {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <style>{`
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
          .container {
            text-align: center;
            padding: 2rem;
            max-width: 560px;
          }
          .logo {
            font-size: 2rem;
            font-weight: 800;
            letter-spacing: -0.02em;
            margin-bottom: 2.5rem;
            background: linear-gradient(135deg, #f59e0b, #fbbf24);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
          .gear-icon {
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
          h1 {
            font-size: clamp(1.6rem, 5vw, 2.4rem);
            font-weight: 700;
            margin-bottom: 1rem;
            line-height: 1.2;
          }
          p {
            color: #9ca3af;
            font-size: 1.05rem;
            line-height: 1.7;
            margin-bottom: 2rem;
          }
          .badge {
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
        `}</style>
      </head>
      <body>
        <div className="container">
          <div className="logo">Shuga Empire</div>
          <div className="gear-icon">⚙️</div>
          <h1>We&apos;ll be back soon</h1>
          <p>
            Our site is currently undergoing scheduled maintenance.<br />
            We&apos;re working hard to improve your experience.
          </p>
          <span className="badge">🔧 Maintenance in Progress</span>
        </div>
      </body>
    </html>
  )
}
