import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

// ─── Helpers ──────────────────────────────────────────────────────────────────
const generateOrderId = () =>
  "ATL-" +
  Math.random().toString(36).substring(2, 6).toUpperCase() +
  "-" +
  Date.now().toString().slice(-4);

// ─── Step Indicator ───────────────────────────────────────────────────────────
const StepIndicator = ({ current }) => {
  const steps = [
    { n: "01", label: "SHIPPING" },
    { n: "02", label: "PAYMENT" },
    { n: "03", label: "REVIEW" },
  ];
  return (
    <div className="flex items-center gap-0 mb-14">
      {steps.map((s, i) => {
        const active = i + 1 === current;
        const done = i + 1 < current;
        return (
          <div key={s.n} className="flex items-center">
            <div className="flex items-center gap-2">
              <span
                className={`text-[10px] tracking-[0.1em] font-medium ${
                  done ? "text-gray-300" : active ? "text-black" : "text-gray-300"
                }`}
              >
                {s.n}
              </span>
              <span
                className={`text-[11px] tracking-[0.2em] font-medium pb-1 ${
                  active
                    ? "text-black border-b border-black"
                    : "text-gray-300"
                }`}
              >
                {s.label}
              </span>
            </div>
            {i < 2 && (
              <div className="w-20 md:w-32 h-px bg-gray-200 mx-4" />
            )}
          </div>
        );
      })}
    </div>
  );
};

// ─── Order Summary Sidebar ────────────────────────────────────────────────────
const OrderSummary = ({ cartItems, subtotal, promoCode, setPromoCode, promoApplied, onApplyPromo }) => {
  const shipping = subtotal >= 500 ? 0 : 25;
  const tax = subtotal * 0.2;
  const total = subtotal + shipping + tax;

  return (
    <div className="bg-[#f7f6f4] p-8 h-fit sticky top-28">
      <p className="text-[10px] tracking-[0.3em] font-medium text-black mb-8">ORDER SUMMARY</p>

      {/* Items */}
      <div className="flex flex-col gap-6 mb-8">
        {cartItems.length === 0 ? (
          <p className="text-[12px] text-gray-400">Your bag is empty.</p>
        ) : (
          cartItems.map((item) => (
            <div key={item.key} className="flex gap-4">
              <div className="w-[72px] h-[88px] bg-white overflow-hidden flex-shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 pt-1">
                <p
                  className="text-[14px] font-medium text-black leading-snug mb-1 uppercase"
                  style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
                >
                  {item.name}
                </p>
                <p className="text-[9px] tracking-[0.15em] text-gray-400 mb-3">
                  REF: {String(item.id).padStart(4, "0")}/24
                  {item.size ? ` • SIZE ${item.size}` : ""}
                  {item.quantity > 1 ? ` • QTY ${item.quantity}` : ""}
                </p>
                <p className="text-[13px] text-black font-light">
                  {item.quantity > 1
                    ? `$${(parseFloat(item.price.replace(/[$,]/g, "")) * item.quantity).toLocaleString("en-US", { minimumFractionDigits: 2 })}`
                    : item.price}
                </p>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="border-t border-gray-200 pt-6 flex flex-col gap-3 mb-6">
        <div className="flex justify-between">
          <span className="text-[11px] tracking-[0.08em] text-gray-500">SUBTOTAL</span>
          <span className="text-[11px] text-black">${subtotal.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[11px] tracking-[0.08em] text-gray-500">SHIPPING</span>
          <span className="text-[11px] text-black">{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[11px] tracking-[0.08em] text-gray-500">VAT (20%)</span>
          <span className="text-[11px] text-black">${tax.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
        </div>
      </div>

      <div className="border-t border-gray-200 pt-5 mb-7">
        <div className="flex justify-between items-baseline">
          <span className="text-[11px] tracking-[0.18em] font-medium text-black">TOTAL</span>
          <span
            className="text-[22px] font-light text-black"
            style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
          >
            ${total.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </span>
        </div>
      </div>

      {/* Promo */}
      <div>
        <p className="text-[9px] tracking-[0.2em] text-gray-400 mb-3">PROMOTIONAL CODE</p>
        <div className="flex gap-0">
          <input
            type="text"
            placeholder="Enter code"
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value)}
            className="flex-1 border border-gray-200 bg-white px-3 py-2.5 text-[11px] tracking-[0.1em] outline-none focus:border-black transition-colors placeholder:text-gray-300"
          />
          <button
            onClick={onApplyPromo}
            className="px-4 border border-l-0 border-gray-200 text-[9px] tracking-[0.2em] text-gray-500 hover:text-black hover:border-black transition-colors bg-white"
          >
            APPLY
          </button>
        </div>
        {promoApplied && (
          <p className="text-[10px] text-green-600 tracking-[0.1em] mt-2">✓ Promo code applied</p>
        )}
      </div>
    </div>
  );
};

// ─── Step 1: Shipping ─────────────────────────────────────────────────────────
const ShippingStep = ({ onNext }) => {
  const [form, setForm] = useState({
    firstName: "", lastName: "", address: "",
    city: "", postal: "", country: "United States",
  });
  const [delivery, setDelivery] = useState("standard");

  const handle = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const countries = ["United States", "United Kingdom", "France", "Germany", "Italy", "India", "Australia", "Canada"];

  const inputCls =
    "w-full border border-gray-200 bg-white px-4 py-3 text-[12px] tracking-[0.05em] outline-none focus:border-black transition-colors placeholder:text-gray-300 text-black";
  const labelCls = "block text-[9px] tracking-[0.22em] text-gray-400 mb-2";

  return (
    <div>
      <h2
        className="text-[28px] font-bold text-black mb-10 uppercase tracking-[-0.01em]"
        style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
      >
        Shipping Details
      </h2>

      <div className="flex flex-col gap-6">
        {/* Name row */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>FIRST NAME</label>
            <input className={inputCls} placeholder="e.g. Julian" value={form.firstName} onChange={handle("firstName")} />
          </div>
          <div>
            <label className={labelCls}>LAST NAME</label>
            <input className={inputCls} placeholder="e.g. Voss" value={form.lastName} onChange={handle("lastName")} />
          </div>
        </div>

        {/* Address */}
        <div>
          <label className={labelCls}>SHIPPING ADDRESS</label>
          <input className={inputCls} placeholder="Street address, apartment, suite" value={form.address} onChange={handle("address")} />
        </div>

        {/* City / Postal / Country */}
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className={labelCls}>CITY</label>
            <input className={inputCls} placeholder="New York" value={form.city} onChange={handle("city")} />
          </div>
          <div>
            <label className={labelCls}>POSTAL CODE</label>
            <input className={inputCls} placeholder="10001" value={form.postal} onChange={handle("postal")} />
          </div>
          <div>
            <label className={labelCls}>COUNTRY</label>
            <div className="relative">
              <select
                className={inputCls + " appearance-none pr-8 cursor-pointer"}
                value={form.country}
                onChange={handle("country")}
              >
                {countries.map((c) => <option key={c}>{c}</option>)}
              </select>
              <svg className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>
          </div>
        </div>

        {/* Delivery Method */}
        <div className="mt-4">
          <p
            className="text-[16px] font-bold text-black mb-5 uppercase tracking-[-0.01em]"
            style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
          >
            Delivery Method
          </p>
          <div className="flex flex-col gap-3">
            {[
              { id: "standard", label: "STANDARD ATELIER DELIVERY", sub: "3–5 business days", price: "Complimentary" },
              { id: "express", label: "EXPRESS PRIORITY", sub: "Next business day", price: "$25.00" },
            ].map((opt) => (
              <label
                key={opt.id}
                className={`flex items-center justify-between px-5 py-4 border cursor-pointer transition-colors ${
                  delivery === opt.id ? "border-black bg-white" : "border-gray-200 bg-white hover:border-gray-400"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${delivery === opt.id ? "border-black" : "border-gray-300"}`}>
                    {delivery === opt.id && <div className="w-2 h-2 rounded-full bg-black" />}
                  </div>
                  <div>
                    <p className="text-[10px] tracking-[0.18em] font-medium text-black">{opt.label}</p>
                    <p className="text-[11px] text-gray-400 mt-0.5">{opt.sub}</p>
                  </div>
                </div>
                <span className="text-[12px] text-black font-light">{opt.price}</span>
                <input type="radio" className="hidden" checked={delivery === opt.id} onChange={() => setDelivery(opt.id)} />
              </label>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={onNext}
        className="mt-10 bg-[#3a3a3a] text-white text-[10px] tracking-[0.3em] font-medium px-10 py-4 hover:bg-black transition-colors"
      >
        CONTINUE TO PAYMENT
      </button>
    </div>
  );
};

// ─── Step 2: Payment ──────────────────────────────────────────────────────────
const PaymentStep = ({ onNext, onBack }) => (
  <div>
    <h2
      className="text-[28px] font-bold text-black mb-10 uppercase tracking-[-0.01em]"
      style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
    >
      Payment
    </h2>

    {/* Notice card */}
    <div className="border border-gray-200 bg-[#fafaf9] px-8 py-10 mb-10">
      <div className="flex gap-5 items-start mb-6">
        <div className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center flex-shrink-0 mt-0.5">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-black">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>
        <div>
          <p
            className="text-[16px] font-medium text-black mb-3 uppercase tracking-[0.05em]"
            style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
          >
            A Note From The Atelier
          </p>
          <p className="text-[13px] text-gray-500 leading-[1.9] max-w-lg">
            We are a small, independent atelier and at this time we are not processing
            payments directly through our website.
          </p>
        </div>
      </div>

      <div className="border-t border-gray-200 pt-7 ml-15">
        <p className="text-[13px] text-gray-500 leading-[1.95] mb-6 max-w-lg">
          Simply proceed to review your order and place it — our team will personally reach out to you
          within <span className="text-black font-medium">24 hours</span> to confirm your selection and
          arrange payment securely. You will receive a notification via:
        </p>
        <div className="flex flex-wrap gap-4">
          {[
            { icon: "🌐", label: "Atelier Website" },
            { icon: "💬", label: "WhatsApp" },
            { icon: "✉️", label: "Email" },
          ].map((ch) => (
            <div key={ch.label} className="flex items-center gap-2.5 border border-gray-200 bg-white px-4 py-2.5">
              <span className="text-[14px]">{ch.icon}</span>
              <span className="text-[10px] tracking-[0.15em] text-gray-600">{ch.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Terms */}
    <div className="border-l-2 border-gray-200 pl-5 mb-10">
      <p className="text-[11px] text-gray-400 leading-[1.8]">
        By placing your order you agree to our{" "}
        <span className="text-black border-b border-black/30 cursor-pointer hover:border-black transition-colors">Terms of Service</span>
        {" "}and{" "}
        <span className="text-black border-b border-black/30 cursor-pointer hover:border-black transition-colors">Privacy Policy</span>.
        All order details are handled with the utmost discretion and care.
      </p>
    </div>

    <div className="flex items-center gap-4">
      <button
        onClick={onBack}
        className="text-[10px] tracking-[0.25em] text-gray-400 hover:text-black transition-colors flex items-center gap-2"
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <polyline points="15 18 9 12 15 6" />
        </svg>
        BACK
      </button>
      <button
        onClick={onNext}
        className="bg-[#3a3a3a] text-white text-[10px] tracking-[0.3em] font-medium px-10 py-4 hover:bg-black transition-colors"
      >
        MOVE TO REVIEW
      </button>
    </div>
  </div>
);

// ─── Step 3: Review ───────────────────────────────────────────────────────────
const ReviewStep = ({ cartItems, subtotal, orderId, onPlace, onBack }) => {
  const shipping = subtotal >= 500 ? 0 : 25;
  const tax = subtotal * 0.2;
  const total = subtotal + shipping + tax;

  return (
    <div>
      <h2
        className="text-[28px] font-bold text-black mb-2 uppercase tracking-[-0.01em]"
        style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
      >
        Review Your Order
      </h2>
      <p className="text-[10px] tracking-[0.2em] text-gray-400 mb-10">
        ORDER REF: <span className="text-black">{orderId}</span>
      </p>

      {/* Items */}
      <div className="flex flex-col gap-0 mb-8">
        {cartItems.map((item, idx) => (
          <div
            key={item.key}
            className={`flex gap-5 py-6 ${idx < cartItems.length - 1 ? "border-b border-gray-100" : ""}`}
          >
            <div className="w-[80px] h-[100px] bg-[#f6f5f3] overflow-hidden flex-shrink-0">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 flex flex-col justify-between py-1">
              <div>
                <p className="text-[9px] tracking-[0.2em] text-gray-400 mb-1">{item.category}</p>
                <p
                  className="text-[18px] font-medium text-black uppercase leading-snug mb-1"
                  style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
                >
                  {item.name}
                </p>
                <p className="text-[10px] tracking-[0.12em] text-gray-400">
                  REF: {String(item.id).padStart(4, "0")}/24
                  {item.size ? ` · SIZE ${item.size}` : ""}
                  {item.material ? ` · ${item.material.toUpperCase()}` : ""}
                </p>
              </div>
              <p className="text-[14px] font-light text-black">
                {item.quantity > 1
                  ? `$${(parseFloat(item.price.replace(/[$,]/g, "")) * item.quantity).toLocaleString("en-US", { minimumFractionDigits: 2 })}`
                  : item.price}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="border-t border-gray-200 pt-6 mb-10 flex flex-col gap-3 max-w-sm">
        <div className="flex justify-between">
          <span className="text-[11px] tracking-[0.08em] text-gray-400">SUBTOTAL</span>
          <span className="text-[11px] text-black">${subtotal.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[11px] tracking-[0.08em] text-gray-400">SHIPPING</span>
          <span className="text-[11px] text-black">{shipping === 0 ? "Complimentary" : `$${shipping.toFixed(2)}`}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[11px] tracking-[0.08em] text-gray-400">VAT (20%)</span>
          <span className="text-[11px] text-black">${tax.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
        </div>
        <div className="flex justify-between pt-4 border-t border-gray-200 items-baseline">
          <span className="text-[11px] tracking-[0.18em] font-medium text-black">TOTAL</span>
          <span
            className="text-[22px] font-light text-black"
            style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
          >
            ${total.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={onBack}
          className="text-[10px] tracking-[0.25em] text-gray-400 hover:text-black transition-colors flex items-center gap-2"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          BACK
        </button>
        <button
          onClick={onPlace}
          className="bg-black text-white text-[10px] tracking-[0.3em] font-medium px-10 py-4 hover:bg-gray-900 transition-colors"
        >
          PLACE ORDER
        </button>
      </div>
    </div>
  );
};

// ─── Thank You Screen ─────────────────────────────────────────────────────────
const ThankYou = ({ orderId }) => (
  <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 py-20">
    {/* Checkmark */}
    <div className="w-16 h-16 border border-black flex items-center justify-center mb-8">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    </div>

    <p className="text-[9px] tracking-[0.35em] text-gray-400 mb-3">ORDER CONFIRMED</p>
    <h1
      className="text-[44px] md:text-[56px] font-light text-black leading-tight mb-4 uppercase"
      style={{ fontFamily: "Cormorant Garamond, Georgia, serif", letterSpacing: "-0.02em" }}
    >
      Thank You.
    </h1>
    <p className="text-[10px] tracking-[0.2em] text-gray-400 mb-8">
      ORDER REF: <span className="text-black">{orderId}</span>
    </p>

    <p className="text-[13px] text-gray-500 leading-[1.9] max-w-md mb-10">
      Your order has been received. Our atelier team will personally reach out
      within <span className="text-black">24 hours</span> to confirm your selection.
      You'll be notified via the site, WhatsApp, and email.
    </p>

    <div className="flex flex-col sm:flex-row gap-3">
        <Link
        to="/track-order"
       className="bg-black text-white text-[10px] tracking-[0.3em] font-medium px-8 py-4 hover:bg-gray-900 transition-colors"
       >
        TRACK YOUR ORDER
        </Link>
      
      <Link
        to="/collections"
        className="border border-gray-200 text-gray-600 text-[10px] tracking-[0.3em] font-medium px-8 py-4 hover:border-black hover:text-black transition-colors text-center"
      >
        CONTINUE SHOPPING
      </Link>
    </div>

    {/* Notification badges */}
    <div className="flex gap-4 mt-14">
      {[
        { icon: "🌐", label: "Site Notification" },
        { icon: "💬", label: "WhatsApp" },
        { icon: "✉️", label: "Email" },
      ].map((ch) => (
        <div key={ch.label} className="flex items-center gap-2 border border-gray-100 px-4 py-2.5">
          <span className="text-[13px]">{ch.icon}</span>
          <span className="text-[9px] tracking-[0.12em] text-gray-400">{ch.label}</span>
        </div>
      ))}
    </div>
  </div>
);

// ─── Main Checkout Page ───────────────────────────────────────────────────────
const Checkout = () => {
  const { cartItems, subtotal } = useCart();
  const [step, setStep] = useState(1);
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [orderId] = useState(generateOrderId);
  const [placed, setPlaced] = useState(false);

  const handlePlace = () => setPlaced(true);

  return (
    <div className="min-h-screen bg-white">
      {/* ── Minimal Checkout Navbar ── */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 h-14 flex items-center justify-between px-8 md:px-12">
        <Link
          to="/"
          className="text-[13px] tracking-[0.25em] font-medium text-black"
          style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
        >
          THE ATELIER
        </Link>
        <div className="flex items-center gap-2.5">
          <span className="text-[9px] tracking-[0.25em] text-gray-400">SECURE CHECKOUT</span>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-400">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </div>
      </header>

      <main className="pt-14">
        {placed ? (
          <ThankYou orderId={orderId} />
        ) : (
          <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-14">
            <StepIndicator current={step} />

            <div className="flex flex-col lg:flex-row gap-16 xl:gap-24">
              {/* Left: Form */}
              <div className="flex-1 min-w-0">
                {step === 1 && <ShippingStep onNext={() => setStep(2)} />}
                {step === 2 && <PaymentStep onNext={() => setStep(3)} onBack={() => setStep(1)} />}
                {step === 3 && (
                  <ReviewStep
                    cartItems={cartItems}
                    subtotal={subtotal}
                    orderId={orderId}
                    onPlace={handlePlace}
                    onBack={() => setStep(2)}
                  />
                )}
              </div>

              {/* Right: Summary */}
              <div className="lg:w-[360px] flex-shrink-0">
                <OrderSummary
                  cartItems={cartItems}
                  subtotal={subtotal}
                  promoCode={promoCode}
                  setPromoCode={setPromoCode}
                  promoApplied={promoApplied}
                  onApplyPromo={() => { if (promoCode.trim()) setPromoApplied(true); }}
                />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ── Minimal Footer ── */}
      {!placed && (
        <footer className="border-t border-gray-100 mt-16">
          <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p
                className="text-[12px] tracking-[0.2em] font-medium text-black mb-1"
                style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
              >
                THE ATELIER
              </p>
              <p className="text-[9px] tracking-[0.1em] text-gray-400">
                © 2024 THE DIGITAL ATELIER. ALL RIGHTS RESERVED.
              </p>
            </div>
            <div className="flex gap-6">
              {["PRIVACY", "TERMS", "SHIPPING", "STORES"].map((l) => (
                <a key={l} href="#" className="text-[9px] tracking-[0.18em] text-gray-400 hover:text-black transition-colors">
                  {l}
                </a>
              ))}
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};

export default Checkout;