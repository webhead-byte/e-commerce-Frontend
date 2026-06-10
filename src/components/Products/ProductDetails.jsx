import { useState, useEffect } from "react";
import Navbar from "../homepage/Navbar";
import Footer from "../homepage/Footer";
import Card from "../Cards/Card";
import { useCart } from "../../context/CartContext"; 


const COMPLEMENTARY = [
  {
    id: "c1",
    name: "Silk Archive Blouse",
    category: "ESSENTIALS",
    price: "$480.00",
    image: "https://images.unsplash.com/photo-1551489186-cf8726f514f8?w=600&q=80",
  },
  {
    id: "c2",
    name: "Pleated Trouser No. 4",
    category: "TAILORING",
    price: "$620.00",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
  },
  {
    id: "c3",
    name: "Lumina Leather Loafer",
    category: "FOOTWEAR",
    price: "$650.00",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
  },
  {
    id: "c4",
    name: "Frame Mini Bag",
    category: "ACCESSORIES",
    price: "$1,100.00",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",
  },
];

const ProductDetails = ({ product, onClose }) => {
  const [selectedSize, setSelectedSize] = useState(null);
  const [added, setAdded] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const { addToCart } = useCart(); // ← ADD THIS

  useEffect(() => {
    if (product) {
      setSelectedSize(null);
      setAdded(false);
      setActiveImage(0);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [product]);

  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose?.(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  if (!product) return null;

  const images = [product.image, product.image, product.image, product.image];
  const sizes = ["38", "40", "42", "44"];

  // ← UPDATED: now calls addToCart with size
  const handleAddToCart = () => {
    if (!selectedSize) return;
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
      material: product.material,
      size: selectedSize,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="pt-14">

        {/* ── Breadcrumb / Back ── */}
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-8 pb-4">
          <div className="flex items-center gap-2.5">
            <button
              onClick={onClose}
              className="text-[10px] tracking-[0.2em] text-gray-400 hover:text-black transition-colors flex items-center gap-1.5"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <polyline points="15 18 9 12 15 6" />
              </svg>
              BACK
            </button>
            <span className="text-gray-300 text-[10px]">/</span>
            <span className="text-[10px] tracking-[0.2em] text-gray-400">SHOP</span>
            <span className="text-gray-300 text-[10px]">/</span>
            <span className="text-[10px] tracking-[0.2em] text-gray-400">{product.category}</span>
            <span className="text-gray-300 text-[10px]">/</span>
            <span className="text-[10px] tracking-[0.2em] text-black truncate max-w-[240px]">
              {product.name.toUpperCase()}
            </span>
          </div>
        </div>

        {/* ── Hero: Images + Info ── */}
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-10">
          <div className="flex flex-col lg:flex-row gap-14 xl:gap-24">

            {/* Left: Gallery */}
            <div className="lg:w-[58%] flex flex-col gap-3">
              <div className="w-full aspect-[4/5] overflow-hidden bg-[#f6f5f3]">
                <img
                  src={images[activeImage]}
                  alt={product.name}
                  className="w-full h-full object-cover object-center transition-opacity duration-300"
                />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {images.map((src, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`aspect-[3/4] overflow-hidden bg-[#f6f5f3] transition-all duration-200 ${
                      activeImage === i
                        ? "ring-1 ring-black ring-offset-1"
                        : "opacity-55 hover:opacity-90"
                    }`}
                  >
                    <img src={src} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Info */}
            <div className="lg:w-[42%] flex flex-col">

              <p className="text-[9px] tracking-[0.35em] text-gray-400 mb-4">{product.category}</p>

              <h1
                className="text-[36px] md:text-[42px] font-medium tracking-[-0.02em] leading-[1.08] text-black mb-3 uppercase"
                style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
              >
                {product.name}
              </h1>

              <p className="text-[10px] tracking-[0.2em] text-gray-400 uppercase mb-6">
                {product.material}
              </p>

              <p className="text-[26px] font-light text-black tracking-wide mb-8">
                {product.price}
              </p>

              <div className="border-t border-gray-100 mb-8" />

              <p className="text-[13px] text-gray-500 leading-[1.9] mb-10">
                Crafted from hand-selected materials, this piece embodies our commitment
                to architectural silhouettes and silent luxury. Designed with a structured
                shoulder and hidden placket for a seamless, refined finish.
              </p>

              {/* Size selector */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-[9px] tracking-[0.28em] font-medium text-black">SELECT SIZE</p>
                  <button className="text-[9px] tracking-[0.15em] text-gray-400 border-b border-gray-300 hover:text-black hover:border-black transition-colors pb-px">
                    SIZE GUIDE
                  </button>
                </div>
                <div className="flex gap-2">
                  {sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`w-12 h-12 text-[11px] tracking-[0.1em] border transition-all duration-200 ${
                        selectedSize === s
                          ? "bg-black text-white border-black"
                          : "bg-white text-gray-600 border-gray-200 hover:border-black"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                {!selectedSize && (
                  <p className="text-[10px] text-gray-400 mt-3 tracking-[0.1em]">
                    Please select a size to continue
                  </p>
                )}
              </div>

              {/* ← UPDATED button */}
              <button
                onClick={handleAddToCart}
                disabled={!selectedSize}
                className={`w-full py-4 text-[10px] tracking-[0.3em] font-medium transition-all duration-300 mb-3 ${
                  added
                    ? "bg-gray-700 text-white"
                    : selectedSize
                    ? "bg-black text-white hover:bg-gray-900"
                    : "bg-gray-100 text-gray-400 cursor-not-allowed"
                }`}
              >
                {added ? "✓ ADDED TO CART" : "ADD TO CART"} {/* ← UPDATED */}
              </button>

              <button className="w-full py-4 text-[10px] tracking-[0.3em] font-medium border border-gray-200 text-gray-600 hover:border-black hover:text-black transition-all duration-200 mb-10 flex items-center justify-center gap-2">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  {/* <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /> */}
                </svg>
                BUY
              </button>

              <div className="flex flex-col gap-5 border-t border-gray-100 pt-8">
                {[
                  {
                    label: "COMPLIMENTARY GLOBAL SHIPPING",
                    sub: "On all orders over $500",
                    icon: (
                      <path d="M1 3h15v13H1zM16 8h4l3 5v3h-7V8z M5.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z M18.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
                    ),
                  },
                  {
                    label: "FREE RETURNS",
                    sub: "Within 30 days of purchase",
                    icon: (
                      <>
                        <polyline points="23 4 23 10 17 10" />
                        <polyline points="1 20 1 14 7 14" />
                        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
                      </>
                    ),
                  },
                  {
                    label: "ETHICALLY SOURCED",
                    sub: "Responsibly made in Milan, Italy",
                    icon: <path d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7z" />,
                  },
                ].map(({ label, sub, icon }) => (
                  <div key={label} className="flex items-start gap-4">
                    <svg
                      width="15" height="15" viewBox="0 0 24 24"
                      fill="none" stroke="currentColor" strokeWidth="1.2"
                      className="text-gray-400 flex-shrink-0 mt-0.5"
                    >
                      {icon}
                    </svg>
                    <div>
                      <p className="text-[10px] tracking-[0.18em] text-black mb-1">{label}</p>
                      <p className="text-[11px] text-gray-400">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>

        {/* ── Composition / Design / Reviews ── */}
        <div className="border-t border-gray-100 bg-[#fafaf9]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-14">

              <div>
                <p className="text-[9px] tracking-[0.3em] font-medium text-black mb-8">THE COMPOSITION</p>
                {[
                  ["Main Fabric", "100% Virgin Wool"],
                  ["Lining", "50% Silk / 50% Cupro"],
                  ["Care", "Dry Clean Only"],
                  ["Origin", "Milan, Italy"],
                ].map(([label, val]) => (
                  <div key={label} className="flex justify-between py-4 border-b border-gray-200 last:border-0">
                    <span className="text-[11px] text-gray-400">{label}</span>
                    <span className="text-[11px] text-black">{val}</span>
                  </div>
                ))}
              </div>

              <div>
                <p className="text-[9px] tracking-[0.3em] font-medium text-black mb-8">DESIGN PHILOSOPHY</p>
                <p className="text-[13px] text-gray-500 leading-[1.9]">
                  This piece was developed over eighteen months in our Milanese atelier.
                  The pattern cutting utilizes a proprietary technique that eliminates
                  traditional side seams, allowing the natural drape of the wool to
                  dictate the garment's movement. A modern heirloom designed to last
                  generations.
                </p>
              </div>

              <div>
                <p className="text-[9px] tracking-[0.3em] font-medium text-black mb-8">REVIEWS & RECEPTION</p>
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex gap-0.5">
                    {[1,2,3,4,5].map((s) => (
                      <svg key={s} width="11" height="11" viewBox="0 0 24 24" fill="black" stroke="none">
                        <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-[11px] text-gray-400">5.0 · 12 reviews</span>
                </div>
                <p className="text-[13px] text-gray-500 leading-[1.9] italic mb-4">
                  "The silhouette is unmatched. It feels like wearing architecture.
                  The weight is perfect for transitional seasons."
                </p>
                <p className="text-[10px] tracking-[0.15em] text-gray-400">— Elena V., Verified Purchase</p>
              </div>

            </div>
          </div>
        </div>

        {/* ── Complementary Pieces ── */}
        <div className="border-t border-gray-100">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16">
            <div className="mb-10">
              <p className="text-[9px] tracking-[0.3em] text-gray-400 mb-3">COMPLETE THE LOOK</p>
              <h2
                className="text-[30px] font-medium tracking-[-0.02em] uppercase"
                style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
              >
                Complementary Pieces
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {COMPLEMENTARY.map((item) => (
                <Card
                  key={item.id}
                  {...item}
                  onAddToCart={(id) => console.log("Add complementary to cart:", id)}
                />
              ))}
            </div>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
};

export default ProductDetails;