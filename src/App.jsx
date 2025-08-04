import Header from './components/Header';
import HeroSection from './components/HeroSection';
import PopularWords from './components/PopularWords';
import Features from './components/Features';
import HowToUse from './components/HowToUse';
import RecentSearches from './components/RecentSearches';
import RoutePreview from './components/RoutePreview';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <PopularWords />
        <Features />
        <HowToUse />
        <RecentSearches />
        <RoutePreview />
      </main>
      <Footer />
    </div>
  );
}

export default App;