import { useCallback, useEffect, useState } from 'react';
import { BackToTop, Footer, Header, Loader } from '@/components';
import { type Page } from '@/data';
import { AboutPage, ContactPage, GalleryPage, HomePage, PrivacyPage, ServicesPage } from '@/pages';

function pageFromPath(pathname: string): Page {
  const path = pathname.replace(/\/$/, '');
  if (path === '/about') return 'about';
  if (path === '/services') return 'services';
  if (path === '/gallery') return 'gallery';
  if (path === '/contact') return 'contact';
  if (path === '/privacy') return 'privacy';
  return 'home';
}

function App() {
  const [page, setPage] = useState<Page>(() => pageFromPath(window.location.pathname));
  const [loading, setLoading] = useState(true);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    const onPopState = (): void => setPage(pageFromPath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((nextPage: Page): void => {
    if (nextPage === page) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setTransitioning(true);
    window.setTimeout(() => {
      const path = nextPage === 'home' ? '/' : `/${nextPage}`;
      window.history.pushState({}, '', path);
      setPage(nextPage);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      window.setTimeout(() => setTransitioning(false), 40);
    }, 260);
  }, [page]);

  const finishLoading = useCallback((): void => setLoading(false), []);

  const renderPage = (): JSX.Element => {
    if (page === 'about') return <AboutPage navigate={navigate} />;
    if (page === 'services') return <ServicesPage navigate={navigate} />;
    if (page === 'gallery') return <GalleryPage navigate={navigate} />;
    if (page === 'contact') return <ContactPage />;
    if (page === 'privacy') return <PrivacyPage />;
    return <HomePage navigate={navigate} />;
  };

  return <div className="app-shell">{loading && <Loader onDone={finishLoading} />}<Header page={page} navigate={navigate} /><div className={transitioning ? 'page-stage is-transitioning' : 'page-stage'}>{renderPage()}</div><Footer navigate={navigate} /><BackToTop /></div>;
}

export default App;
