import { Link } from "react-router-dom";
import Card from "../Cards/Card";

const trendingProducts = [
  {
    id: 1,
    name: "Handmade Wool Coat",
    price: "$249.99",
    category: "NEW ARRIVAL",
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80",
  },
  {
    id: 2,
    name: "Pure Cotton Shirt",
    price: "$79.99",
    category: "BEST SELLER",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80",
  },
  {
    id: 3,
    name: "Leather Loafers",
    price: "$159.00",
    category: "TRENDING",
    image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600&q=80",
  },
  {
    id: 4,
    name: "Wide Leg Jeans",
    price: "$89.90",
    category: "NEW ARRIVAL",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=80",
  },
];

const Trending = () => {
  const handleAddToCart = (id) => {
    console.log("Added to cart:", id);
    // wire up to your cart context here
  };

  return (
    <section className="py-20 px-6 max-w-[1440px] mx-auto">
      {/* Section header */}
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="text-[10px] tracking-[0.22em] text-gray-400 uppercase mb-2">
            Curated Selection
          </p>
          <h2
            className="text-3xl font-light text-black"
            style={{ fontFamily: "Cormorant Garamond, Georgia, serif", letterSpacing: "-0.02em" }}
          >
            Trending Now
          </h2>
        </div>
        <Link
          to="/new"
          className="text-[10px] tracking-[0.18em] text-gray-500 hover:text-black transition-colors border-b border-gray-300 hover:border-black pb-0.5"
        >
          VIEW ALL
        </Link>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {trendingProducts.map((product) => (
          <Card
            key={product.id}
            {...product}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>
    </section>
  );
};

export default Trending;