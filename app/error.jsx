'use client';
import { useEffect } from 'react';

// Same self-repair as global-error.jsx, for errors inside a page.
export default function PageError() {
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
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#0b0a09', color: '#f2c25f', letterSpacing: '.2em', fontSize: 12, textTransform: 'uppercase' }}>
      <p>Loading the latest version… <a href="" style={{ color: '#f6f1e8' }} onClick={(e) => { e.preventDefault(); window.location.reload(); }}>Tap to reload</a></p>
    </div>
  );
}
