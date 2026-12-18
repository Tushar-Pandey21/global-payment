import { useEffect, useRef } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { SiteHeader } from './components/layout/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter';
import { HomePage } from './pages/HomePage';
import { CountriesPage } from './pages/CountriesPage';
import { CountryDetailPage } from './pages/CountryDetailPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { SolutionDetailPage } from './pages/SolutionDetailPage';
import { ContactPage } from './pages/ContactPage';
import { PolicyPage } from './pages/PolicyPage';
import { CompanySectorPage } from './pages/CompanySectorPage';
import { AboutPage } from './pages/AboutPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { PricingPage } from './pages/PricingPage';
import { GrievancePage } from './pages/GrievancePage';
import { PartnersPage } from './pages/PartnersPage';
import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { RouteMeta } from './components/layout/RouteMeta';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (hash) {
      const raf = requestAnimationFrame(() => {
        const target = document.querySelector(hash);
        if (!target) return;
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target as HTMLElement, { offset: -24 });
        } else {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
      return () => cancelAnimationFrame(raf);
    }
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);

  useEffect(() => {
    const onScrollTop = () => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('nixafin:scroll-top', onScrollTop);
    return () => window.removeEventListener('nixafin:scroll-top', onScrollTop);
  }, []);

  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <RouteMeta />
      <ScrollManager />
      <div className="flex min-h-screen flex-col bg-white text-ink">
        <SiteHeader />
        <main className="flex-1 overflow-x-clip">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/countries" element={<CountriesPage />} />
            <Route path="/countries/:slug" element={<CountryDetailPage />} />
            <Route path="/solutions" element={<SolutionsPage />} />
            <Route path="/solutions/e-wallets" element={<Navigate to="/solutions" replace />} />
            <Route path="/solutions/:slug" element={<SolutionDetailPage />} />
            <Route path="/company/luxury" element={<Navigate to="/" replace />} />
            <Route path="/company/:slug" element={<CompanySectorPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/regulatory" element={<Navigate to="/" replace />} />
            <Route path="/onboarding" element={<OnboardingPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/grievance" element={<GrievancePage />} />
            <Route path="/partners" element={<PartnersPage />} />
            <Route path="/case-studies" element={<CaseStudiesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/policies/:slug" element={<PolicyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <SiteFooter />
      </div>
    </BrowserRouter>
  );
}
export default App;
