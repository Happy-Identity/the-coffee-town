'use client';
import { useEffect } from 'react';

/*
  If the site was updated while a page was open, the open page can ask for files the new version replaced,
  which shows Next.js's "Application error" screen. Instead, reload once to the latest version.
  (A short time window stops it reloading in a loop if something else is wrong.)
*/
export default function GlobalError() {
  useEffect(() => {
    try {
      const last = +sessionStorage.getItem('ct-reloaded-at') || 0;
      if (Date.now() - last > 15000) {
        sessionStorage.setItem('ct-reloaded-at', String(Date.now()));
        window.location.reload();
      }
    } catch (e) { window.location.reload(); }
  }, []);
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#0b0a09', color: '#f2c25f', fontFamily: 'sans-serif', letterSpacing: '.2em', fontSize: 12, textTransform: 'uppercase' }}>
        <p>Loading the latest version… <a href="" style={{ color: '#f6f1e8' }} onClick={(e) => { e.preventDefault(); window.location.reload(); }}>Tap to reload</a></p>
      </body>
    </html>
  );
}
