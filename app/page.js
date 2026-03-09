import Header from "./components/Header";
import Hero from "./components/Hero";
import ExploreSection from "./components/ExploreSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Header />
      <main>
        <Hero />
        <ExploreSection />
      </main>
      <Footer />
    </div>
  );
}
