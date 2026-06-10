import Navbar from "../../components/homepage/Navbar";
import Hero from "../../components/homepage/Hero";
import Trending from "../../components/homepage/Trending";
import Footer from "../../components/homepage/Footer";

// Sustainable banner section
const SustainableBanner = () => (
  <section className="bg-[#f7f6f4] py-20 px-6 text-center">
    <div className="max-w-xl mx-auto">
      <h2
        className="text-3xl font-light mb-4 text-black"
        style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
      >
        Sustainable Selection
      </h2>
      <p className="text-[13px] text-gray-500 leading-relaxed mb-7">
        Committed to environmental consciousness. Explore our recycled fabrics and
        eco-aware production processes.
      </p>
      <a
        href="#"
        className="text-[10px] tracking-[0.2em] text-black border-b border-black pb-0.5 hover:opacity-60 transition-opacity"
      >
        KNOW MORE
      </a>
    </div>
  </section>
);

// Mediterranean Spirit section
const BrandStory = () => (
  <section className="py-20 px-6 max-w-[1440px] mx-auto">
    <div className="grid md:grid-cols-2 gap-12 items-center">
      <div className="overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=80"
          alt="Mediterranean Spirit"
          className="w-full object-cover hover:scale-[1.02] transition-transform duration-700"
          style={{ aspectRatio: "4/3" }}
        />
      </div>
      <div className="md:pl-8">
        <p className="text-[10px] tracking-[0.22em] text-gray-400 uppercase mb-4">
          Since 1984
        </p>
        <h2
          className="text-4xl font-light text-black mb-6 leading-tight"
          style={{ fontFamily: "Cormorant Garamond, Georgia, serif", letterSpacing: "-0.02em" }}
        >
          Mediterranean<br />Spirit, Global<br />Reach
        </h2>
        <p className="text-[13px] text-gray-500 leading-relaxed mb-8 max-w-sm">
          Born on the shores of the Mediterranean, our brand is a reflection of timeless
          warmth and contemporary sophistication. We design for the modern individual who
          seeks effortless style and enduring quality.
        </p>
        <a
          href="#"
          className="text-[10px] tracking-[0.2em] text-black border-b border-black pb-0.5 hover:opacity-60 transition-opacity"
        >
          OUR MANIFESTO
        </a>
      </div>
    </div>
  </section>
);

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Trending />
        <SustainableBanner />
        <BrandStory />
      </main>
      <Footer />
    </div>
  );
};

export default Home;