import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="pt-14">

      {/* ── Main Hero ── */}
      <div className="relative w-full overflow-hidden" style={{ height: "90vh" }}>
        <img
          src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1400&q=80"
          alt="New Collection"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Text — top left, like the reference */}
        <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-16">
          <div className="max-w-lg">
            <h1
              className="text-5xl md:text-[72px] font-bold text-white leading-[1.0] mb-8 uppercase"
              style={{ fontFamily: "Cormorant Garamond, Georgia, serif", letterSpacing: "-0.01em" }}
            >
              The Silent<br />Revolution.
            </h1>
            <Link
              to="/collections"
              className="inline-block bg-white/20 border border-white text-white text-[10px] tracking-[0.25em] px-6 py-2.5 hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm"
            >
              SHOP NOW
            </Link>
          </div>
        </div>
      </div>

      {/* ── Essentials ── */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16">

        {/* Header row */}
        <div className="flex items-start justify-between mb-8">
          <h2
            className="text-[32px] font-light text-black tracking-[-0.01em]"
            style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
          >
            Collections
          </h2>
          <p className="text-[12px] text-gray-400 leading-relaxed max-w-[260px] text-right hidden md:block">
            A curated selection of objects designed to transcend seasons. Focusing on materials and architectural form.
          </p>
        </div>

        {/* Grid: tall left + two stacked right */}
        <div className="grid grid-cols-2 gap-3">

          {/* Left — tall Clothing */}
          <div className="relative overflow-hidden group" style={{ height: "480px" }}>
            <img
              src="https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80"
              alt="Clothing"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 p-6">
              <p className="text-[9px] tracking-[0.25em] text-white/60 mb-1">FIGURE 01</p>
              <p
                className="text-white text-lg font-light uppercase tracking-[0.15em]"
                style={{ fontFamily: "Cormorant Garamond, serif" }}
              >
                Clothing
              </p>
            </div>
          </div>

          {/* Right — two stacked */}
          <div className="flex flex-col gap-3" style={{ height: "480px" }}>

            {/* Bags */}
            <div className="relative overflow-hidden group flex-1">
              <img
                src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700&q=80"
                alt="Bags"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-4 flex items-end justify-between w-full">
                <div>
                  <p className="text-[9px] tracking-[0.2em] text-white/60 mb-0.5">LUXURY 07</p>
                  <p className="text-white text-[11px] tracking-[0.1em]">BAG</p>
                </div>
                <p className="text-white/60 text-[10px] tracking-[0.1em]">$480</p>
              </div>
            </div>

            {/* Accessories */}
            <div className="relative overflow-hidden group flex-1">
              <img
                src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=700&q=80"
                alt="Accessories"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-4">
                <p className="text-[9px] tracking-[0.2em] text-white/60 mb-0.5">ACCESSORIES</p>
                <p className="text-white text-[11px] tracking-[0.1em] uppercase tracking-[0.15em]">Accessories</p>
              </div>
            </div>

          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;