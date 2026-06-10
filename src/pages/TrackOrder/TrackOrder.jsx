import { useParams, Link } from "react-router-dom";
import Navbar from "../../components/homepage/Navbar";
import Footer from "../../components/homepage/Footer";

// ─── Mock order data keyed by ID ──────────────────────────────────────────────
const ORDERS = {
  "ATL-X4K2-8731": {
    id: "ATL-X4K2-8731",
    placedOn: "28 April 2025",
    estimatedDelivery: "02 May 2025",
    deliveredOn: "01 May 2025",
    status: "Delivered",
    carrier: "DHL Express",
    trackingNumber: "1Z999AA10123456784",
    shippingTo: {
      name: "Elena Voss",
      address: "142 West 57th Street, Apt 12A",
      city: "New York, NY 10019",
      country: "United States",
    },
    items: [
      {
        name: "Structured Wool Coat",
        category: "OUTERWEAR",
        size: "M",
        ref: "0012/24",
        price: "$1,240.00",
        image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&q=80",
      },
    ],
    subtotal: "$1,240.00",
    shipping: "Complimentary",
    tax: "$248.00",
    total: "$1,488.00",
    timeline: [
      { label: "Order Placed", date: "28 Apr · 09:14", done: true },
      { label: "Order Confirmed", date: "28 Apr · 11:30", done: true },
      { label: "Dispatched", date: "29 Apr · 08:00", done: true },
      { label: "In Transit", date: "30 Apr · 14:22", done: true },
      { label: "Out for Delivery", date: "01 May · 07:45", done: true },
      { label: "Delivered", date: "01 May · 13:10", done: true },
    ],
  },
  "ATL-M9P1-3344": {
    id: "ATL-M9P1-3344",
    placedOn: "10 March 2025",
    estimatedDelivery: "15 May 2025",
    deliveredOn: null,
    status: "In Transit",
    carrier: "FedEx International",
    trackingNumber: "7489234590238",
    shippingTo: {
      name: "Elena Voss",
      address: "142 West 57th Street, Apt 12A",
      city: "New York, NY 10019",
      country: "United States",
    },
    items: [
      {
        name: "Pleated Trouser No. 4",
        category: "TAILORING",
        size: "40",
        ref: "0024/24",
        price: "$620.00",
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&q=80",
      },
      {
        name: "Frame Mini Bag",
        category: "ACCESSORIES",
        size: "One Size",
        ref: "0031/24",
        price: "$1,100.00",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80",
      },
    ],
    subtotal: "$1,720.00",
    shipping: "Complimentary",
    tax: "$344.00",
    total: "$2,064.00",
    timeline: [
      { label: "Order Placed", date: "10 Mar · 16:42", done: true },
      { label: "Order Confirmed", date: "11 Mar · 09:00", done: true },
      { label: "Dispatched", date: "12 Mar · 11:15", done: true },
      { label: "In Transit", date: "13 Mar · 08:30", done: true },
      { label: "Out for Delivery", date: null, done: false },
      { label: "Delivered", date: null, done: false },
    ],
  },
};

// ─── Fallback for unknown IDs ─────────────────────────────────────────────────
const FALLBACK = {
  id: "UNKNOWN",
  status: "Processing",
  placedOn: "—",
  estimatedDelivery: "—",
  deliveredOn: null,
  carrier: "—",
  trackingNumber: "—",
  shippingTo: { name: "—", address: "—", city: "—", country: "—" },
  items: [],
  subtotal: "$0.00", shipping: "—", tax: "$0.00", total: "$0.00",
  timeline: [
    { label: "Order Placed", date: "—", done: true },
    { label: "Order Confirmed", date: null, done: false },
    { label: "Dispatched", date: null, done: false },
    { label: "In Transit", date: null, done: false },
    { label: "Out for Delivery", date: null, done: false },
    { label: "Delivered", date: null, done: false },
  ],
};

// ─── Status config ────────────────────────────────────────────────────────────
const STATUS_CONFIG = {
  Delivered: { bg: "bg-green-50", text: "text-green-700", dot: "bg-green-500", border: "border-green-100" },
  "In Transit": { bg: "bg-amber-50", text: "text-amber-700", dot: "bg-amber-500", border: "border-amber-100" },
  Processing: { bg: "bg-blue-50", text: "text-blue-700", dot: "bg-blue-400", border: "border-blue-100" },
  Dispatched: { bg: "bg-purple-50", text: "text-purple-700", dot: "bg-purple-400", border: "border-purple-100" },
};

// ─── Timeline Step ────────────────────────────────────────────────────────────
const TimelineStep = ({ step, isLast, isCurrent }) => (
  <div className="flex gap-4">
    <div className="flex flex-col items-center">
      <div
        className={`w-3 h-3 rounded-full border-2 flex-shrink-0 mt-0.5 transition-all ${
          step.done
            ? "bg-black border-black"
            : isCurrent
            ? "bg-white border-black"
            : "bg-white border-gray-200"
        }`}
      />
      {!isLast && (
        <div className={`w-px flex-1 mt-1 mb-1 min-h-[32px] ${step.done ? "bg-black" : "bg-gray-100"}`} />
      )}
    </div>
    <div className={`pb-6 ${isLast ? "pb-0" : ""}`}>
      <p
        className={`text-[11px] tracking-[0.12em] font-medium mb-0.5 ${
          step.done ? "text-black" : "text-gray-300"
        }`}
      >
        {step.label.toUpperCase()}
      </p>
      {step.date && (
        <p className="text-[10px] text-gray-400">{step.date}</p>
      )}
      {!step.done && !step.date && (
        <p className="text-[10px] text-gray-200">Pending</p>
      )}
    </div>
  </div>
);

// ─── TrackOrder Page ──────────────────────────────────────────────────────────
const TrackOrder = () => {
  const { orderId } = useParams();
  const order = ORDERS[orderId] || { ...FALLBACK, id: orderId || "UNKNOWN" };
  const sc = STATUS_CONFIG[order.status] || STATUS_CONFIG["Processing"];

  const currentStepIdx = order.timeline.findLastIndex?.((s) => s.done) ??
    [...order.timeline].reverse().findIndex((s) => s.done);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="pt-14">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-12 pb-20">

          {/* ── Breadcrumb ── */}
          <div className="flex items-center gap-2.5 mb-10">
            <Link
              to="/account"
              className="text-[10px] tracking-[0.2em] text-gray-400 hover:text-black transition-colors flex items-center gap-1.5"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <polyline points="15 18 9 12 15 6" />
              </svg>
              MY ACCOUNT
            </Link>
            <span className="text-gray-300 text-[10px]">/</span>
            <span className="text-[10px] tracking-[0.2em] text-black">{order.id}</span>
          </div>

          {/* ── Header ── */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-2">
            <div>
              <p className="text-[9px] tracking-[0.32em] text-gray-400 mb-2">ORDER TRACKING</p>
              <h1
                className="text-[36px] md:text-[44px] font-light text-black leading-none uppercase tracking-[-0.02em]"
                style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
              >
                {order.id}
              </h1>
              <p className="text-[11px] text-gray-400 mt-2">Placed on {order.placedOn}</p>
            </div>
            <div className={`inline-flex items-center gap-2 border px-4 py-2.5 self-start md:self-auto ${sc.bg} ${sc.border}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
              <span className={`text-[10px] tracking-[0.2em] font-medium ${sc.text}`}>
                {order.status.toUpperCase()}
              </span>
            </div>
          </div>

          <div className="border-t border-gray-100 mt-6 mb-12" />

          {/* ── Main Content ── */}
          <div className="flex flex-col lg:flex-row gap-16 xl:gap-24">

            {/* LEFT: Timeline + Shipping Info */}
            <div className="lg:w-[320px] flex-shrink-0 flex flex-col gap-12">

              {/* Timeline */}
              <div>
                <p className="text-[9px] tracking-[0.32em] font-medium text-gray-400 mb-8">SHIPMENT PROGRESS</p>
                <div>
                  {order.timeline.map((step, i) => (
                    <TimelineStep
                      key={step.label}
                      step={step}
                      isLast={i === order.timeline.length - 1}
                      isCurrent={i === currentStepIdx + 1}
                    />
                  ))}
                </div>
              </div>

              {/* Carrier Info */}
              <div>
                <p className="text-[9px] tracking-[0.32em] font-medium text-gray-400 mb-6">CARRIER DETAILS</p>
                <div className="flex flex-col gap-4">
                  {[
                    { label: "CARRIER", val: order.carrier },
                    { label: "TRACKING NUMBER", val: order.trackingNumber },
                    { label: "ESTIMATED DELIVERY", val: order.estimatedDelivery },
                    ...(order.deliveredOn ? [{ label: "DELIVERED ON", val: order.deliveredOn }] : []),
                  ].map(({ label, val }) => (
                    <div key={label} className="flex justify-between py-3 border-b border-gray-100 last:border-0">
                      <span className="text-[10px] tracking-[0.12em] text-gray-400">{label}</span>
                      <span className="text-[11px] text-black text-right max-w-[160px]">{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shipping To */}
              <div>
                <p className="text-[9px] tracking-[0.32em] font-medium text-gray-400 mb-6">SHIPPING TO</p>
                <div className="bg-[#fafaf9] border border-gray-100 px-5 py-5">
                  <p className="text-[12px] font-medium text-black mb-1">{order.shippingTo.name}</p>
                  <p className="text-[11px] text-gray-400 leading-[1.8]">
                    {order.shippingTo.address}<br />
                    {order.shippingTo.city}<br />
                    {order.shippingTo.country}
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT: Items + Summary */}
            <div className="flex-1 min-w-0">

              {/* Items */}
              <div>
                <p className="text-[9px] tracking-[0.32em] font-medium text-gray-400 mb-8">ORDER ITEMS</p>
                <div className="flex flex-col gap-0">
                  {order.items.map((item, idx) => (
                    <div
                      key={item.name}
                      className={`flex gap-6 py-7 ${idx < order.items.length - 1 ? "border-b border-gray-100" : ""}`}
                    >
                      <div className="w-[100px] h-[124px] bg-[#f6f5f3] overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 flex flex-col justify-between py-1">
                        <div>
                          <p className="text-[9px] tracking-[0.2em] text-gray-400 mb-1.5">{item.category}</p>
                          <p
                            className="text-[20px] font-medium text-black uppercase leading-snug mb-1"
                            style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
                          >
                            {item.name}
                          </p>
                          <p className="text-[10px] tracking-[0.12em] text-gray-400">
                            REF: {item.ref} · SIZE {item.size}
                          </p>
                        </div>
                        <p className="text-[15px] font-light text-black mt-4">{item.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Summary */}
              <div className="mt-10 border-t border-gray-100 pt-8">
                <p className="text-[9px] tracking-[0.32em] font-medium text-gray-400 mb-6">ORDER SUMMARY</p>
                <div className="flex flex-col gap-3 max-w-sm">
                  {[
                    { label: "SUBTOTAL", val: order.subtotal },
                    { label: "SHIPPING", val: order.shipping },
                    { label: "VAT (20%)", val: order.tax },
                  ].map(({ label, val }) => (
                    <div key={label} className="flex justify-between">
                      <span className="text-[11px] tracking-[0.08em] text-gray-400">{label}</span>
                      <span className="text-[11px] text-black">{val}</span>
                    </div>
                  ))}
                  <div className="flex justify-between items-baseline pt-4 border-t border-gray-100 mt-1">
                    <span className="text-[11px] tracking-[0.18em] font-medium text-black">TOTAL</span>
                    <span
                      className="text-[22px] font-light text-black"
                      style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
                    >
                      {order.total}
                    </span>
                  </div>
                </div>
              </div>

              {/* Help / Support */}
              <div className="mt-12 border border-gray-100 bg-[#fafaf9] px-7 py-7">
                <p className="text-[9px] tracking-[0.28em] font-medium text-black mb-3">NEED ASSISTANCE?</p>
                <p className="text-[12px] text-gray-500 leading-relaxed mb-5 max-w-md">
                  Our atelier team is available to help with any questions about your order.
                  Reach us via WhatsApp, email, or live chat — we respond within 2 hours.
                </p>
                <div className="flex flex-wrap gap-3">
                  {[
                    { label: "WHATSAPP", icon: "💬" },
                    { label: "EMAIL US", icon: "✉️" },
                    { label: "LIVE CHAT", icon: "🌐" },
                  ].map((c) => (
                    <button
                      key={c.label}
                      className="flex items-center gap-2 border border-gray-200 bg-white px-4 py-2.5 text-[9px] tracking-[0.18em] text-gray-600 hover:border-black hover:text-black transition-colors"
                    >
                      <span>{c.icon}</span>
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Back link */}
              <div className="mt-10">
                <Link
                  to="/account"
                  className="text-[10px] tracking-[0.22em] text-gray-400 hover:text-black transition-colors flex items-center gap-2"
                >
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                  BACK TO MY ACCOUNT
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TrackOrder;