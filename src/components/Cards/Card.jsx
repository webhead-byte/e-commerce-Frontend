import { useState } from "react";
import { useCart } from "../../context/CartContext";

/**
 * Card — universal product card used across the entire site.
 *
 * Props:
 *   id             — product id
 *   name           — product name
 *   price          — display price string e.g. "$129.99"
 *   image          — image URL
 *   category       — optional label above name
 *   material       — optional material string (passed to cart)
 *   hideAddToCart  — if true, hides the "Add to Bag" button (e.g. on Cart page)
 *   onAddToCart(id)— optional extra callback when "Add to Bag" is clicked
 */
const Card = ({
  id,
  name = "Product Name",
  price = "$0.00",
  image,
  category,
  material,
  hideAddToCart = false,
  onAddToCart,
}) => {
  const [hovered, setHovered] = useState(false);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({ id, name, price, image, category, material });
    if (onAddToCart) onAddToCart(id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div
      className="group block cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image container */}
      <div className="relative overflow-hidden bg-[#f4f4f4]" style={{ aspectRatio: "3/4" }}>
        {image ? (
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-300">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <rect x="3" y="3" width="18" height="18" rx="1" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
          </div>
        )}

        {/* Wishlist button */}
        {/* <button
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
          className={`absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-white/90 hover:bg-white transition-all duration-200 ${
            hovered ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1"
          }`}
          aria-label="Add to wishlist"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button> */}

        {/* Add to Bag — hidden if hideAddToCart=true */}
        {!hideAddToCart && (
          <div
            className={`absolute bottom-0 left-0 right-0 transition-all duration-300 ease-out ${
              hovered ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
            }`}
          >
            <button
              onClick={handleAdd}
              className={`w-full py-3 text-[10px] tracking-[0.2em] font-medium transition-all duration-200 ${
                added ? "bg-gray-700 text-white" : "bg-black text-white hover:bg-gray-800"
              }`}
            >
              {added ? "✓ ADDED TO BAG" : "ADD TO BAG"}
            </button>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="pt-3 pb-2">
        {category && (
          <p className="text-[10px] tracking-[0.15em] text-gray-400 uppercase mb-1">
            {category}
          </p>
        )}
        <p className="text-[13px] text-gray-900 leading-snug mb-1 group-hover:text-gray-600 transition-colors">
          {name}
        </p>
        <p className="text-[13px] text-gray-500">{price}</p>
      </div>
    </div>
  );
};

export default Card;