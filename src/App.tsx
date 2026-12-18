import DownloadsSection from "./components/landing/DownloadsSection";
import FaqSection from "./components/landing/FaqSection";
import FinalCta from "./components/landing/FinalCta";
import Footer from "./components/landing/Footer";
import Header from "./components/landing/Header";
import Hero from "./components/landing/Hero";
import HowItWorks from "./components/landing/HowItWorks";

export default function App() {
  return (
    <div className="min-w-[320px] bg-paper text-ink antialiased selection:bg-brand-primary-soft selection:text-brand-primary-hover">
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <DownloadsSection />
        <FaqSection />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
