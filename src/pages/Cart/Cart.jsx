import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/homepage/Navbar";
import Footer from "../../components/homepage/Footer";
import Card from "../../components/Cards/Card";
import { useCart } from "../../context/CartContext";

// ─── Suggested Products ───────────────────────────────────────────────────────
const SUGGESTED = [
    {
        id: "s1",
        name: "Cocoon Cashmere Wrap",
        category: "OUTERWEAR",
        price: "$640.00",
        image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80",
    },
    {
        id: "s2",
        name: "Linea Pleat Trouser",
        category: "TAILORING",
        price: "$450.00",
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
    },
    {
        id: "s3",
        name: "Minimal Leather Tote",
        category: "ACCESSORIES",
        price: "$890.00",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",
    },
    {
        id: "s4",
        name: "Sculpted Cashmere Knit",
        category: "KNITWEAR",
        price: "$1,200.00",
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80",
    },
];

// ─── Cart Page ────────────────────────────────────────────────────────────────
const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, subtotal } = useCart();
    const [promoCode, setPromoCode] = useState("");
    const [promoApplied, setPromoApplied] = useState(false);

    const shipping = subtotal >= 500 ? 0 : 25;
    const tax = subtotal * 0.0838;
    const total = subtotal + shipping + tax;

    const handlePromo = () => {
        if (promoCode.trim()) setPromoApplied(true);
    };

    const isEmpty = cartItems.length === 0;

    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            <main className="pt-14">
                <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-12 pb-20">

                    {/* ── Page Header ── */}
                    <div className="mb-2">
                        <p className="text-[9px] tracking-[0.3em] text-gray-400 mb-2">YOUR SELECTION</p>
                        <p className="text-[11px] tracking-[0.15em] text-gray-400">
                            DIGITAL ATELIER — AUTUMN / WINTER 2024
                        </p>
                    </div>

                    <div className="border-t border-gray-100 mt-6 mb-10" />

                    {isEmpty ? (
                        /* ── Empty State ── */
                        <div className="flex flex-col items-center justify-center py-32 text-center">
                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-gray-200 mb-6">
                                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                                <line x1="3" y1="6" x2="21" y2="6" />
                                <path d="M16 10a4 4 0 0 1-8 0" />
                            </svg>
                            <p className="text-[13px] text-gray-400 mb-2 tracking-wide">Your bag is empty</p>
                            <p className="text-[11px] text-gray-300 mb-8">Add pieces from the collection to get started</p>
                            <Link
                                to="/collections"
                                className="text-[10px] tracking-[0.25em] border-b border-black text-black pb-0.5 hover:opacity-60 transition-opacity"
                            >
                                EXPLORE COLLECTIONS
                            </Link>
                        </div>
                    ) : (
                        <div className="flex flex-col lg:flex-row gap-16">

                            {/* ── Left: Cart Items ── */}
                            <div className="flex-1">
                                <div className="flex flex-col gap-0">
                                    {cartItems.map((item, idx) => (
                                        <div
                                            key={item.key}
                                            className={`flex gap-6 py-8 ${idx < cartItems.length - 1 ? "border-b border-gray-100" : ""}`}
                                        >
                                            {/* Image */}
                                            <div className="w-[140px] flex-shrink-0 bg-[#f6f5f3] aspect-[3/4] overflow-hidden">
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>

                                            {/* Info */}
                                            <div className="flex-1 flex flex-col justify-between py-1">
                                                <div>
                                                    <p className="text-[9px] tracking-[0.25em] text-gray-400 mb-2">{item.category}</p>
                                                    <h3
                                                        className="text-[20px] font-medium tracking-[-0.01em] leading-tight text-black uppercase mb-2"
                                                        style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
                                                    >
                                                        {item.name}
                                                    </h3>
                                                    {item.material && (
                                                        <p className="text-[10px] tracking-[0.1em] text-gray-400 uppercase mb-4">
                                                            {item.material}
                                                        </p>
                                                    )}

                                                    {/* Size + Quantity row */}
                                                    <div className="flex items-center gap-8 mb-6">
                                                        {item.size && (
                                                            <div>
                                                                <p className="text-[9px] tracking-[0.2em] text-gray-400 mb-1.5">SIZE</p>
                                                                <p className="text-[11px] tracking-[0.1em] text-black font-medium">{item.size}</p>
                                                            </div>
                                                        )}
                                                        <div>
                                                            <p className="text-[9px] tracking-[0.2em] text-gray-400 mb-1.5">QUANTITY</p>
                                                            <div className="flex items-center gap-3">
                                                                <button
                                                                    onClick={() => updateQuantity(item.key, -1)}
                                                                    className="w-6 h-6 flex items-center justify-center border border-gray-200 hover:border-black transition-colors text-gray-600 hover:text-black"
                                                                    aria-label="Decrease quantity"
                                                                >
                                                                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                                        <line x1="5" y1="12" x2="19" y2="12" />
                                                                    </svg>
                                                                </button>
                                                                <span className="text-[13px] tracking-[0.1em] text-black w-4 text-center">
                                                                    {String(item.quantity).padStart(2, "0")}
                                                                </span>
                                                                <button
                                                                    onClick={() => updateQuantity(item.key, 1)}
                                                                    className="w-6 h-6 flex items-center justify-center border border-gray-200 hover:border-black transition-colors text-gray-600 hover:text-black"
                                                                    aria-label="Increase quantity"
                                                                >
                                                                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                                        <line x1="12" y1="5" x2="12" y2="19" />
                                                                        <line x1="5" y1="12" x2="19" y2="12" />
                                                                    </svg>
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Ref number */}
                                                    <p className="text-[10px] tracking-[0.15em] text-gray-300">
                                                        REF. {String(item.id).padStart(4, "0")}/24/09
                                                    </p>
                                                </div>

                                                {/* Actions + Price */}
                                                <div className="flex items-end justify-between mt-4">
                                                    <div className="flex items-center gap-5">
                                                        <button
                                                            onClick={() => removeFromCart(item.key)}
                                                            className="flex items-center gap-1.5 text-[9px] tracking-[0.2em] text-gray-400 hover:text-black transition-colors"
                                                        >
                                                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                                                <polyline points="3 6 5 6 21 6" />
                                                                <path d="M19 6l-1 14H6L5 6" />
                                                                <path d="M10 11v6M14 11v6" />
                                                                <path d="M9 6V4h6v2" />
                                                            </svg>
                                                            REMOVE
                                                        </button>
                                                        <button className="flex items-center gap-1.5 text-[9px] tracking-[0.2em] text-gray-400 hover:text-black transition-colors">
                                                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                                                            </svg>
                                                            MOVE TO WISHLIST
                                                        </button>
                                                    </div>
                                                    <p className="text-[16px] font-light text-black tracking-wide">
                                                        {item.quantity > 1
                                                            ? `$${(parseFloat(item.price.replace(/[$,]/g, "")) * item.quantity).toLocaleString("en-US", { minimumFractionDigits: 2 })}`
                                                            : item.price}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* ── Delivery Banner ── */}
                                <div className="mt-8 border border-gray-100 bg-[#fafaf9] px-6 py-5 flex items-start gap-4">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-gray-400 flex-shrink-0 mt-0.5">
                                        <rect x="1" y="3" width="15" height="13" rx="1" />
                                        <path d="M16 8h4l3 5v3h-7V8z" />
                                        <circle cx="5.5" cy="18.5" r="2.5" />
                                        <circle cx="18.5" cy="18.5" r="2.5" />
                                    </svg>
                                    <div>
                                        <p className="text-[10px] tracking-[0.2em] text-black mb-1">
                                            {subtotal >= 500
                                                ? "COMPLIMENTARY STANDARD DELIVERY"
                                                : `ADD $${(500 - subtotal).toFixed(2)} FOR FREE SHIPPING`}
                                        </p>
                                        <p className="text-[11px] text-gray-400 leading-relaxed">
                                            {subtotal >= 500
                                                ? "As an Atelier Member, your current selection qualifies for complimentary carbon-neutral shipping and premium packaging."
                                                : "Orders over $500 qualify for complimentary carbon-neutral shipping and premium packaging."}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* ── Right: Order Summary ── */}
                            <div className="lg:w-[340px] flex-shrink-0">
                                <div className="border border-gray-100 p-8 sticky top-24">
                                    <p className="text-[9px] tracking-[0.3em] font-medium text-black mb-8">ORDER SUMMARY</p>

                                    <div className="flex flex-col gap-4 mb-6">
                                        <div className="flex justify-between">
                                            <span className="text-[11px] tracking-[0.1em] text-gray-500">SUBTOTAL</span>
                                            <span className="text-[11px] text-black">
                                                ${subtotal.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                                            </span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-[11px] tracking-[0.1em] text-gray-500">SHIPPING</span>
                                            <span className="text-[11px] text-black">
                                                {shipping === 0 ? "Complimentary" : `$${shipping.toFixed(2)}`}
                                            </span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-[11px] tracking-[0.1em] text-gray-500">ESTIMATED TAX</span>
                                            <span className="text-[11px] text-black">
                                                ${tax.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Promo code */}
                                    <div className="flex gap-2 mb-6">
                                        <input
                                            type="text"
                                            placeholder="PROMO CODE"
                                            value={promoCode}
                                            onChange={(e) => setPromoCode(e.target.value)}
                                            className="flex-1 border border-gray-200 px-3 py-2.5 text-[10px] tracking-[0.15em] outline-none focus:border-black transition-colors placeholder:text-gray-300"
                                        />
                                        <button
                                            onClick={handlePromo}
                                            className="px-4 py-2.5 border border-gray-200 text-[10px] tracking-[0.15em] hover:border-black hover:text-black text-gray-500 transition-colors"
                                        >
                                            APPLY
                                        </button>
                                    </div>
                                    {promoApplied && (
                                        <p className="text-[10px] text-green-600 tracking-[0.1em] mb-4">✓ Promo code applied</p>
                                    )}

                                    <div className="border-t border-gray-100 pt-6 mb-8">
                                        <div className="flex justify-between items-baseline">
                                            <span className="text-[11px] tracking-[0.15em] text-black font-medium">TOTAL</span>
                                            <span
                                                className="text-[22px] font-light text-black"
                                                style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
                                            >
                                                ${total.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                                            </span>
                                        </div>
                                    </div>

                                    {/* CTA Buttons */}
                                    <Link
                                        to="/checkout"
                                        className="w-full bg-black text-white py-4 text-[10px] tracking-[0.3em] font-medium hover:bg-gray-900 transition-colors mb-3 block text-center"
                                    >
                                        PROCEED TO CHECKOUT
                                    </Link>
                                    <button className="w-full border border-gray-200 text-gray-600 py-4 text-[10px] tracking-[0.3em] font-medium hover:border-black hover:text-black transition-colors mb-8">
                                        EXPRESS PAY
                                    </button>

                                    {/* Payment icons */}
                                    <div className="mb-6">
                                        <p className="text-[9px] tracking-[0.2em] text-gray-400 mb-3">PAYMENT OPTIONS</p>
                                        <div className="flex gap-2">
                                            {["VISA", "MC", "AMEX"].map((card) => (
                                                <div
                                                    key={card}
                                                    className="border border-gray-200 px-2.5 py-1.5 text-[8px] tracking-[0.1em] text-gray-400"
                                                >
                                                    {card}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Secure badge */}
                                    <div className="flex items-center gap-2">
                                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-400">
                                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                        </svg>
                                        <span className="text-[9px] tracking-[0.18em] text-gray-400">SECURE CHECKOUT GUARANTEED</span>
                                    </div>
                                </div>
                            </div>

                        </div>
                    )}
                </div>

                {/* ── You May Also Like ── */}
                <div className="border-t border-gray-100 bg-[#fafaf9]">
                    <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16">
                        <div className="mb-10">
                            <p className="text-[9px] tracking-[0.3em] text-gray-400 mb-3">CURATED FOR YOU</p>
                            <h2
                                className="text-[30px] font-medium tracking-[-0.02em] uppercase"
                                style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
                            >
                                You May Also Like
                            </h2>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {SUGGESTED.map((item) => (
                                <Card key={item.id} {...item} />
                            ))}
                        </div>
                    </div>
                </div>

            </main>
            <Footer />
        </div>
    );
};

export default Cart;