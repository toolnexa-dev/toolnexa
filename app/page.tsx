import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import Stats from "../components/Stats";
import Features from "../components/Features";
import FeaturedTools from "../components/FeaturedTools";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-white">
      <Navbar />
      <Hero />
      <SearchBar />
      <Stats />
      <Features />
      <FeaturedTools />
      <Footer />
    </main>
  );
}