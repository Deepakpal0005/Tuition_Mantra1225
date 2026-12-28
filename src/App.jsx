
import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import TuitionMantraLanding from './TuitionMantraLanding';
import DigitalMarketing from './DigitalMarketing';

const SEO = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const baseUrl = 'https://tuitionmantra.com';

    const seoData = {
      '/': {
        title: 'Tuition Mantra | Online Tuition for Gulf & UK Students',
        description: 'Tuition Mantra offers personalised online tuition for students in UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, Oman and the UK.',
        canonical: `${baseUrl}/`
      },
      '/digital-marketing': {
        title: 'Digital Marketing Services | Tuition Mantra',
        description: 'Explore digital marketing services from Tuition Mantra to help businesses improve their online presence and reach their target audience.',
        canonical: `${baseUrl}/digital-marketing`
      }
    };

    const path = pathname.replace(/\/+$/, '') || '/';
    const page = seoData[path];

    if (!page) return;

    document.title = page.title;

    const setMeta = (attribute, name, content) => {
      let tag = document.querySelector(
        `meta[${attribute}="${name}"]`
      );

      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attribute, name);
        document.head.appendChild(tag);
      }

      tag.setAttribute('content', content);
    };

    setMeta('name', 'description', page.description);
    setMeta('name', 'robots', 'index, follow');

    setMeta('property', 'og:title', page.title);
    setMeta('property', 'og:description', page.description);
    setMeta('property', 'og:url', page.canonical);

    let canonical = document.querySelector(
      'link[rel="canonical"]'
    );

    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }

    canonical.setAttribute('href', page.canonical);

  }, [pathname]);

  return null;
};

const App = () => {
  return (
    <>
      <SEO />

      <Routes>
        <Route path="/" element={<TuitionMantraLanding />} />

        <Route
          path="/digital-marketing"
          element={<DigitalMarketing />}
        />
      </Routes>
    </>
  );
};

export default App;
