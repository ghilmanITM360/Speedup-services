import { Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

// Lazy load components below the fold for better initial performance
const About = lazy(() => import('./components/About'));
const Services = lazy(() => import('./components/Services'));
const VisionMission = lazy(() => import('./components/VisionMission'));
const Industries = lazy(() => import('./components/Industries'));
const WhyChooseUs = lazy(() => import('./components/WhyChooseUs'));
const Compliance = lazy(() => import('./components/Compliance'));
const QuoteForm = lazy(() => import('./components/QuoteForm'));
const Footer = lazy(() => import('./components/Footer'));

const LoadingFallback = () => (
  <div className="w-full h-32 flex items-center justify-center">
    <div className="w-8 h-8 border-4 border-primary-green border-t-transparent rounded-full animate-spin" />
  </div>
);

// Main Application Component
export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={<LoadingFallback />}>
          <About />
          <VisionMission />
          <Services />
          <Industries />
          <WhyChooseUs />
          <Compliance />
          <QuoteForm />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}
