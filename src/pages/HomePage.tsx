import { useSearchParams } from 'react-router-dom';
import { getCorridorEntity } from '../data/countries';
import { HeroSection } from '../components/home/HeroSection';
import { FilmSection } from '../components/home/FilmSection';
import { CorridorCalculatorSection } from '../components/home/CorridorCalculatorSection';
import { SolutionsBentoSection } from '../components/home/SolutionsBentoSection';
import { WhoWeServeSection } from '../components/home/WhoWeServeSection';
import { CodeShowcaseSection } from '../components/home/CodeShowcaseSection';
import { CountryCoverageSection } from '../components/home/CountryCoverageSection';
import { TestimonialsFaqSection } from '../components/home/TestimonialsFaqSection';

export function HomePage() {
  const [params] = useSearchParams();
  const from = getCorridorEntity(params.get('from'), 'in').flag;
  const to = getCorridorEntity(params.get('to'), 'ae').flag;

  return (
    <>
      <HeroSection />
      <FilmSection />
      <CorridorCalculatorSection initialFrom={from} initialTo={to} />
      <CountryCoverageSection />
      <SolutionsBentoSection />
      <WhoWeServeSection />
      <CodeShowcaseSection />
      <TestimonialsFaqSection />
    </>
  );
}
