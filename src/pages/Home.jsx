import React, { useEffect } from 'react';
import homeHtml from '../homeBody.html?raw';
import homeJs from '../homeScripts.js?raw';
import { navHtml, ctaHtml } from '../nav.js';

// The animated hero, reels carousel and home sections are ported as-is (HTML + their own script).
// Links in them that point to other pages are routed here.
const ROUTES = {
  services: '/services', 'projects-page': '/projects', 'contact-page': '/contact',
  about: '/about', projects: '/case-studies', blog: '/blog', industries: '/industries',
  careers: '/careers', sitemap: '/sitemap', privacy: '/privacy', terms: '/terms', cookies: '/cookies', disclaimer: '/disclaimer',
};
const toPath = (k) => ROUTES[k] || (k.startsWith('s-') ? '/services/' + k.slice(2) : k.startsWith('p-') ? '/blog/' + k.slice(2) : k.startsWith('i-') ? '/industries/' + k.slice(2) : k.startsWith('c-') ? '/case-studies/' + k.slice(2) : null);

const html = homeHtml.replace('<!--NAV-->', navHtml()).replace('<!--CTA-->', ctaHtml);

export default function Home() {
  useEffect(() => {
    document.title = 'MASTRVOX | Digital Marketing Agency';
    window.scrollTo(0, 0);
    const onClick = (e) => {
      const a = e.target.closest && e.target.closest('[data-go]');
      if (!a) return;
      const p = toPath(a.dataset.go);
      if (!p) return;
      e.preventDefault(); e.stopPropagation();
      location.hash = '#' + p;
    };
    document.addEventListener('click', onClick, true);
    const s = document.createElement('script');
    s.textContent = homeJs;
    document.body.appendChild(s);
    let id = null;
    try { id = sessionStorage.getItem('mx-scroll'); sessionStorage.removeItem('mx-scroll'); } catch (_) {}
    if (id) setTimeout(() => { const el = document.getElementById(id); if (el) el.scrollIntoView({ block: 'start' }); }, 80);
    return () => {
      document.removeEventListener('click', onClick, true);
      s.remove();
      // The home scripts own timers/listeners; a clean reload on exit keeps every other page lightweight.
      setTimeout(() => location.reload(), 0);
    };
  }, []);
  return <div className="home-island" dangerouslySetInnerHTML={{ __html: html }} />;
}
