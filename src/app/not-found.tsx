import './globals.scss';

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <main
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            fontFamily: 'sans-serif',
          }}
        >
          <h1 style={{ fontSize: '4rem', margin: 0 }}>404</h1>
          <p>Page Not Found</p>
        </main>
      </body>
    </html>
  );
}
