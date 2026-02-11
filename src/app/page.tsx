import Hero from "../components/sections/Hero";
import Features from "../components/sections/Features";
import Pricing from "../components/sections/Pricing";
import Coverage from "../components/sections/Coverage"; // Import Coverage

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Features />
      <Pricing />
      <Coverage /> {/* Pasang di sini */}
    </main>
  );
}