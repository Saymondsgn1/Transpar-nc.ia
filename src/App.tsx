import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { CompararModelosPage } from './pages/CompararModelosPage';
import { DadosGlobaisPage } from './pages/DadosGlobaisPage';
import { FontesPage } from './pages/FontesPage';
import { HomePage } from './pages/HomePage';
import { ModeloAbertoPage } from './pages/ModeloAbertoPage';
import { ModelosPage } from './pages/ModelosPage';
import { SobrePage } from './pages/SobrePage';

import { MODELOS_DETALHES } from './data/modelosDetalhes';
import { LanguageProvider } from './i18n/LanguageProvider';

function normalizePath(pathname: string): string {
  if (pathname === '/sobre' || pathname === '/sobre/') return '/sobre';
  if (pathname === '/dados' || pathname === '/dados/') return '/dados';
  if (pathname === '/modelos' || pathname === '/modelos/') return '/modelos';
  if (pathname === '/modelo' || pathname === '/modelo/') {
    return '/modelos/gemini';
  }
  if (pathname.startsWith('/modelos/')) {
    const slug = pathname.replace(/^\/modelos\//, '').replace(/\/+$/, '');
    if (slug && slug in MODELOS_DETALHES) {
      return `/modelos/${slug}`;
    }
    return '/modelos/gemini';
  }
  if (pathname === '/comparar' || pathname === '/comparar/') return '/comparar';
  if (pathname === '/fontes' || pathname === '/fontes/') return '/fontes';
  return '/';
}

export function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [compareLeftId, setCompareLeftId] = useState<string>('gemini');

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((target: string) => {
    if (target.startsWith('/#')) {
      const hashId = target.slice(2);
      if (window.location.pathname !== '/') {
        window.history.pushState({}, '', target);
        setCurrentPath('/');
        setTimeout(() => {
          document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    if (target.startsWith('/comparar?modelo=')) {
      const slug = target.slice('/comparar?modelo='.length);
      if (slug && slug in MODELOS_DETALHES) {
        setCompareLeftId(slug);
      }
      if (window.location.pathname !== '/comparar') {
        window.history.pushState({}, '', '/comparar');
      }
      setCurrentPath('/comparar');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const next = normalizePath(target);
    if (next !== window.location.pathname) {
      window.history.pushState({}, '', next);
    }
    setCurrentPath(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <LanguageProvider>
      <div
        id="top"
        className="min-h-screen bg-[var(--superfice)] text-[var(--text-dark)] flex flex-col"
      >
        <Header currentPath={currentPath} onNavigate={navigate} />

        <main className="pt-[67px] flex-1 w-full">
          {currentPath === '/sobre' && <SobrePage />}
          {currentPath === '/dados' && <DadosGlobaisPage onNavigate={navigate} />}
          {currentPath === '/modelos' && <ModelosPage onNavigate={navigate} />}
          {currentPath.startsWith('/modelos/') && (
            <ModeloAbertoPage
              key={currentPath}
              modelId={currentPath.replace('/modelos/', '')}
              onNavigate={navigate}
            />
          )}
          {currentPath === '/comparar' && (
            <CompararModelosPage key={compareLeftId} initialLeftId={compareLeftId} />
          )}
          {currentPath === '/fontes' && <FontesPage />}
          {currentPath === '/' && <HomePage onNavigate={navigate} />}
        </main>

        <Footer onNavigate={navigate} />
      </div>
    </LanguageProvider>
  );
}

export default App;
