import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import * as P0 from './pages/Pages.jsx';
import * as P2 from './pages/Pages2.jsx';
const P = { ...P0, ...P2 };

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route element={<Layout />}>
        <Route path="/about" element={<P.About />} />
        <Route path="/services" element={<P.ServicesIndex />} />
        <Route path="/services/:key" element={<P.ServicePage />} />
        <Route path="/industries" element={<P.IndustriesIndex />} />
        <Route path="/industries/:key" element={<P.IndustryPage />} />
        <Route path="/case-studies" element={<P.CaseIndex />} />
        <Route path="/case-studies/:key" element={<P.CasePage />} />
        <Route path="/blog" element={<P.BlogIndex />} />
        <Route path="/blog/:key" element={<P.BlogPost />} />
        <Route path="/projects" element={<P.Projects />} />
        <Route path="/careers" element={<P.Careers />} />
        <Route path="/contact" element={<P.Contact />} />
        <Route path="/sitemap" element={<P.Sitemap />} />
        <Route path="/privacy" element={<P.Legal k="privacy" />} />
        <Route path="/terms" element={<P.Legal k="terms" />} />
        <Route path="/cookies" element={<P.Legal k="cookies" />} />
        <Route path="/disclaimer" element={<P.Legal k="disclaimer" />} />
        <Route path="*" element={<P.NotFound />} />
      </Route>
    </Routes>
  );
}
