import { useState, useMemo } from "react";
import Navbar from "../../components/homepage/Navbar";
import Footer from "../../components/homepage/Footer";
import ProductDetails from "../../components/Products/ProductDetails";
import Card from "../../components/Cards/Card";
import useProducts from "../../hooks/useProduct";

const SIZES        = ["XS", "S", "M", "L", "XL"];
const COLORS       = [
  { name: "Black",    hex: "#1a1a1a" },
  { name: "Ivory",    hex: "#f5f0e8" },
  { name: "Charcoal", hex: "#4a4a4a" },
  { name: "Sand",     hex: "#c9b99a" },
];
const SORT_OPTIONS   = ["NEWEST FIRST", "PRICE: LOW–HIGH", "PRICE: HIGH–LOW"];
const ITEMS_PER_PAGE = 6;

const Accessories = () => {
  const [activeCategory,  setActiveCategory]  = useState(null);
  const [activeSizes,     setActiveSizes]     = useState([]);
  const [activeColor,     setActiveColor]     = useState(null);
  const [sortBy,          setSortBy]          = useState("NEWEST FIRST");
  const [sortOpen,        setSortOpen]        = useState(false);
  const [search,          setSearch]          = useState("");
  const [currentPage,     setCurrentPage]     = useState(1);
  const [priceRange,      setPriceRange]      = useState(2500);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // ── Fetch accessories only (product_type = 2) ─────────────────────────────
  const { products, loading, error } = useProducts({ product_type: 2 });

  // ── Derive categories dynamically from API data ───────────────────────────
  const categories = useMemo(() => {
    const map = {};
    products.forEach((p) => {
      const cat = p.category_name ?? "OTHER";
      map[cat] = (map[cat] ?? 0) + 1;
    });
    return Object.entries(map).map(([label, count]) => ({ label, count }));
  }, [products]);

  // ── Client-side filter + sort ─────────────────────────────────────────────
  const filtered = useMemo(() => products.filter((p) => {
    const matchCat    = !activeCategory || p.category_name === activeCategory;
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase());
    const matchPrice  = Number(p.price) <= priceRange;
    return matchCat && matchSearch && matchPrice;
  }), [products, activeCategory, search, priceRange]);

  const sorted = useMemo(() => [...filtered].sort((a, b) => {
    if (sortBy === "PRICE: LOW–HIGH") return Number(a.price) - Number(b.price);
    if (sortBy === "PRICE: HIGH–LOW") return Number(b.price) - Number(a.price);
    return 0;
  }), [filtered, sortBy]);

  const totalPages = Math.ceil(sorted.length / ITEMS_PER_PAGE);
  const paginated  = sorted.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const toggleSize = (s) =>
    setActiveSizes((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);

  const clearFilters = () => {
    setActiveCategory(null);
    setActiveSizes([]);
    setActiveColor(null);
    setPriceRange(2500);
    setSearch("");
    setCurrentPage(1);
  };

  const getImage = (p) =>
    p.images?.find((i) => i.is_primary)?.image_url ?? p.images?.[0]?.image_url ?? "";

  if (selectedProduct) {
    return <ProductDetails product={selectedProduct} onClose={() => setSelectedProduct(null)} />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-14">

        {/* Header */}
        <div className="max-w-[1440px] mx-auto px-6 pt-14 pb-10 border-b border-gray-100">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-[52px] font-medium tracking-[-0.02em] leading-none mb-3 text-black"
                style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}>
                ACCESSORIES
              </h1>
              <p className="text-[13px] text-gray-500 max-w-sm leading-relaxed">
                Refined finishing pieces — scarves, belts, shoes, and headwear crafted to complete the modern wardrobe.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input type="text" placeholder="SEARCH ACCESSORIES..." value={search}
                  onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                  className="pl-8 pr-4 py-2.5 border border-gray-200 text-[10px] tracking-[0.15em] outline-none focus:border-black transition-colors w-56 placeholder:text-gray-400" />
              </div>
              <div className="relative">
                <button onClick={() => setSortOpen(!sortOpen)}
                  className="flex items-center gap-2 text-[10px] tracking-[0.15em] text-black border border-gray-200 px-4 py-2.5 hover:border-black transition-colors">
                  <span className="text-gray-400 mr-1">SORT BY:</span>
                  <span className="font-medium">{sortBy}</span>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9" /></svg>
                </button>
                {sortOpen && (
                  <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 shadow-sm z-20 w-52">
                    {SORT_OPTIONS.map((opt) => (
                      <button key={opt} onClick={() => { setSortBy(opt); setSortOpen(false); }}
                        className={`w-full text-left px-4 py-2.5 text-[10px] tracking-[0.12em] hover:bg-gray-50 transition-colors ${sortBy === opt ? "text-black font-medium" : "text-gray-500"}`}>
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="max-w-[1440px] mx-auto px-6 py-10 flex gap-10">

          {/* Sidebar */}
          <aside className="hidden md:block w-48 flex-shrink-0">
            <div className="mb-10">
              <p className="text-[9px] tracking-[0.25em] font-medium text-black mb-4">CATEGORIES</p>
              <ul className="flex flex-col gap-2">
                {categories.map(({ label, count }) => (
                  <li key={label}>
                    <button onClick={() => { setActiveCategory(activeCategory === label ? null : label); setCurrentPage(1); }}
                      className={`w-full flex items-center justify-between text-[11px] tracking-[0.12em] py-0.5 transition-colors ${activeCategory === label ? "text-black font-medium" : "text-gray-500 hover:text-black"}`}>
                      <span>{label}</span>
                      <span className={`text-[10px] ${activeCategory === label ? "text-black" : "text-gray-400"}`}>({count})</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-10">
              <p className="text-[9px] tracking-[0.25em] font-medium text-black mb-4">SIZE</p>
              <div className="flex flex-wrap gap-2">
                {SIZES.map((s) => (
                  <button key={s} onClick={() => toggleSize(s)}
                    className={`w-10 h-10 text-[10px] tracking-[0.1em] border transition-all duration-200 ${activeSizes.includes(s) ? "bg-black text-white border-black" : "bg-white text-gray-600 border-gray-200 hover:border-black"}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-10">
              <p className="text-[9px] tracking-[0.25em] font-medium text-black mb-4">COLOR</p>
              <div className="flex gap-2">
                {COLORS.map(({ name, hex }) => (
                  <button key={name} onClick={() => setActiveColor(activeColor === name ? null : name)} aria-label={name}
                    className={`w-7 h-7 rounded-full border-2 transition-all duration-200 ${activeColor === name ? "border-black scale-110" : "border-transparent hover:border-gray-400"}`}
                    style={{ backgroundColor: hex, boxShadow: hex === "#f5f0e8" ? "inset 0 0 0 1px #ddd" : undefined }} />
                ))}
              </div>
            </div>

            <div className="mb-10">
              <p className="text-[9px] tracking-[0.25em] font-medium text-black mb-4">PRICE RANGE</p>
              <input type="range" min={50} max={2500} step={50} value={priceRange}
                onChange={(e) => { setPriceRange(Number(e.target.value)); setCurrentPage(1); }}
                className="w-full accent-black" />
              <div className="flex justify-between mt-2">
                <span className="text-[10px] text-gray-400">$50</span>
                <span className="text-[10px] text-gray-400">${priceRange >= 2500 ? "2500+" : priceRange}</span>
              </div>
            </div>

            <button onClick={clearFilters}
              className="w-full border border-gray-300 text-[9px] tracking-[0.2em] py-3 hover:border-black hover:text-black text-gray-500 transition-all duration-200">
              CLEAR FILTERS
            </button>
          </aside>

          {/* Grid */}
          <div className="flex-1">
            {loading ? (
              <div className="flex items-center justify-center py-32">
                <div className="w-5 h-5 border border-black border-t-transparent rounded-full animate-spin" />
              </div>
            ) : error ? (
              <div className="flex flex-col items-center justify-center py-32 text-center">
                <p className="text-[13px] text-gray-400 mb-3">{error}</p>
              </div>
            ) : paginated.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-32 text-center">
                <p className="text-[13px] text-gray-400 mb-3">No products match your filters.</p>
                <button onClick={clearFilters} className="text-[10px] tracking-[0.18em] text-black border-b border-black pb-0.5">CLEAR FILTERS</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-10">
                {paginated.map((product) => (
                  <div key={product.id} onClick={() => setSelectedProduct(product)} className="cursor-pointer">
                    <Card
                      id={product.id}
                      name={product.name}
                      price={`$${Number(product.price).toLocaleString("en-US", { minimumFractionDigits: 2 })}`}
                      category={product.category_name}
                      image={getImage(product)}
                      onAddToCart={() => {}}
                    />
                    <p className="text-[10px] tracking-[0.1em] text-gray-400 mt-1 uppercase">{product.material}</p>
                  </div>
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-3 mt-16">
                <button onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage === 1}
                  className="text-[10px] tracking-[0.15em] text-gray-400 hover:text-black disabled:opacity-30 transition-colors flex items-center gap-1.5">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="15 18 9 12 15 6" /></svg>
                  PREVIOUS
                </button>
                <div className="flex items-center gap-1">
                  {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                    const p = i + 1;
                    return (
                      <button key={p} onClick={() => setCurrentPage(p)}
                        className={`w-8 h-8 text-[11px] tracking-[0.1em] transition-colors ${currentPage === p ? "text-black border-b border-black font-medium" : "text-gray-400 hover:text-black"}`}>
                        {String(p).padStart(2, "0")}
                      </button>
                    );
                  })}
                </div>
                <button onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}
                  className="text-[10px] tracking-[0.15em] text-gray-400 hover:text-black disabled:opacity-30 transition-colors flex items-center gap-1.5">
                  NEXT
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="9 18 15 12 9 6" /></svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Accessories;