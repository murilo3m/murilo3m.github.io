// src/App.js
import React, { Suspense } from 'react';
import { Helmet } from 'react-helmet-async';
import Header from './components/Header';
import About from './components/About';
import Footer from './components/Footer';
import { SkeletonGrid } from './components/ui/skeleton';
import { useTranslation } from './i18n';
import './index.css';
const Experience = React.lazy(() => import('./components/Experience'));
const Projects = React.lazy(() => import('./components/Projects'));
const Skills = React.lazy(() => import('./components/Skills'));
const Education = React.lazy(() => import('./components/Education'));
//const Certifications = React.lazy(() => import('./components/Certifications'));
const Contact = React.lazy(() => import('./components/Contact'));

function App() {
  const { language, t } = useTranslation();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Helmet>
        <html lang={language} />
        <title>{t.meta.title}</title>
        <meta name="description" content={t.meta.description} />
        <meta name="author" content="Murilo Maldonado Mendes" />
        <meta property="og:title" content={t.meta.ogTitle} />
        <meta property="og:description" content={t.meta.ogDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://murilo3m.github.io/" />
        <meta property="og:locale" content={language === 'pt' ? 'pt_BR' : 'en_US'} />
        <link rel="canonical" href="https://murilo3m.github.io/" />
        {/* SEO: Structured Data for Google */}
        <script type="application/ld+json">{`
          {
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Murilo Maldonado Mendes",
            "url": "https://murilo3m.github.io/",
            "sameAs": [
              "https://github.com/murilo3m",
              "https://www.linkedin.com/in/murilo-maldonado-mendes-31480a98/"
            ],
            "jobTitle": "${t.meta.structuredJobTitle}",
            "description": "${t.meta.structuredDescription}"
          }
        `}</script>
        {/* SEO: Robots meta tag */}
        <meta name="robots" content="index, follow" />
      </Helmet>
      <Header />
      <div className="main-content">
        <About />
        <Suspense fallback={<div className="container py-16"><SkeletonGrid count={6} /></div>}>
          <Experience />
          <Projects />
          <Skills />
          <Education />
          {/*<Certifications />*/}
          <Contact />
        </Suspense>
      </div>
      <Footer />
    </div>
  );
}

export default App;
