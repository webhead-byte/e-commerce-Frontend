import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/homepage/Navbar";
import Footer from "../../components/homepage/Footer";

// ─── Mock Data ────────────────────────────────────────────────────────────────
const MOCK_USER = {
  name: "Elena Voss",
  email: "elena.voss@atelier.com",
  phone: "+1 (212) 555-0192",
  address: {
    line1: "142 West 57th Street, Apt 12A",
    city: "New York",
    state: "NY",
    postal: "10019",
    country: "United States",
  },
  memberSince: "March 2022",
  tier: "ATELIER MEMBER",
};

const MOCK_ORDERS = [
  {
    id: "ATL-X4K2-8731",
    date: "28 April 2025",
    status: "Delivered",
    statusColor: "text-green-600",
    items: [
      {
        name: "Structured Wool Coat",
        category: "OUTERWEAR",
        size: "M",
        price: "$1,240.00",
        image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&q=80",
      },
    ],
    total: "$1,488.00",
  },
  {
    id: "ATL-M9P1-3344",
    date: "10 March 2025",
    status: "In Transit",
    statusColor: "text-amber-600",
    items: [
      {
        name: "Pleated Trouser No. 4",
        category: "TAILORING",
        size: "40",
        price: "$620.00",
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=300&q=80",
      },
      {
        name: "Frame Mini Bag",
        category: "ACCESSORIES",
        size: "One Size",
        price: "$1,100.00",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300&q=80",
      },
    ],
    total: "$2,064.00",
  },
  {
    id: "ATL-R7C5-6620",
    date: "02 January 2025",
    status: "Delivered",
    statusColor: "text-green-600",
    items: [
      {
        name: "Silk Archive Blouse",
        category: "ESSENTIALS",
        size: "S",
        price: "$480.00",
        image: "https://images.unsplash.com/photo-1551489186-cf8726f514f8?w=300&q=80",
      },
    ],
    total: "$576.00",
  },
];

// ─── Section Header ───────────────────────────────────────────────────────────
const SectionLabel = ({ children }) => (
  <p className="text-[9px] tracking-[0.32em] font-medium text-gray-400 mb-6">{children}</p>
);

// ─── Edit Field ───────────────────────────────────────────────────────────────
const EditableField = ({ label, value, onChange, editing }) => (
  <div className="py-4 border-b border-gray-100 last:border-0">
    <p className="text-[9px] tracking-[0.22em] text-gray-400 mb-1.5">{label}</p>
    {editing ? (
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full text-[13px] text-black border-b border-black outline-none bg-transparent pb-0.5 focus:border-black"
      />
    ) : (
      <p className="text-[13px] text-black">{value}</p>
    )}
  </div>
);

// ─── Status Badge ─────────────────────────────────────────────────────────────
const StatusBadge = ({ status }) => {
  const styles = {
    Delivered: "bg-green-50 text-green-700 border-green-100",
    "In Transit": "bg-amber-50 text-amber-700 border-amber-100",
    Processing: "bg-blue-50 text-blue-700 border-blue-100",
    Cancelled: "bg-red-50 text-red-600 border-red-100",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 text-[9px] tracking-[0.15em] border px-2.5 py-1 ${styles[status] || "bg-gray-50 text-gray-500 border-gray-100"}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${status === "Delivered" ? "bg-green-500" : status === "In Transit" ? "bg-amber-500" : "bg-blue-500"}`} />
      {status.toUpperCase()}
    </span>
  );
};

// ─── Account Page ─────────────────────────────────────────────────────────────
const Account = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(MOCK_USER);
  const [editingContact, setEditingContact] = useState(false);
  const [editingAddress, setEditingAddress] = useState(false);
  const [activeTab, setActiveTab] = useState("orders"); // orders | wishlist

  const updateUser = (key) => (val) => setUser((u) => ({ ...u, [key]: val }));
  const updateAddress = (key) => (val) =>
    setUser((u) => ({ ...u, address: { ...u.address, [key]: val } }));

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="pt-14">
        {/* ── Page Header ── */}
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-12 pb-0">
          <div className="flex items-end justify-between mb-2">
            <div>
              <p className="text-[9px] tracking-[0.32em] text-gray-400 mb-2">MY ACCOUNT</p>
              <h1
                className="text-[36px] md:text-[44px] font-light text-black leading-none uppercase tracking-[-0.02em]"
                style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
              >
                {user.name}
              </h1>
            </div>
            <div className="hidden md:flex flex-col items-end gap-1 pb-1">
              <span className="text-[9px] tracking-[0.25em] text-gray-400 border border-gray-200 px-3 py-1.5">
                {user.tier}
              </span>
              <p className="text-[10px] text-gray-400">Member since {user.memberSince}</p>
            </div>
          </div>
          <div className="border-t border-gray-100 mt-6" />
        </div>

        {/* ── Body ── */}
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-12">
          <div className="flex flex-col lg:flex-row gap-16 xl:gap-24">

            {/* ── LEFT: User Details ── */}
            <div className="lg:w-[340px] flex-shrink-0 flex flex-col gap-10">

              {/* Contact Info */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <SectionLabel>CONTACT INFORMATION</SectionLabel>
                  <button
                    onClick={() => setEditingContact((v) => !v)}
                    className="text-[9px] tracking-[0.2em] text-gray-400 hover:text-black transition-colors border-b border-gray-200 hover:border-black pb-px mb-6"
                  >
                    {editingContact ? "SAVE" : "EDIT"}
                  </button>
                </div>
                <EditableField label="FULL NAME" value={user.name} onChange={updateUser("name")} editing={editingContact} />
                <EditableField label="EMAIL ADDRESS" value={user.email} onChange={updateUser("email")} editing={editingContact} />
                <EditableField label="PHONE NUMBER" value={user.phone} onChange={updateUser("phone")} editing={editingContact} />
              </div>

              {/* Shipping Address */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <SectionLabel>SHIPPING ADDRESS</SectionLabel>
                  <button
                    onClick={() => setEditingAddress((v) => !v)}
                    className="text-[9px] tracking-[0.2em] text-gray-400 hover:text-black transition-colors border-b border-gray-200 hover:border-black pb-px mb-6"
                  >
                    {editingAddress ? "SAVE" : "EDIT"}
                  </button>
                </div>
                <EditableField label="STREET ADDRESS" value={user.address.line1} onChange={updateAddress("line1")} editing={editingAddress} />
                <EditableField label="CITY" value={user.address.city} onChange={updateAddress("city")} editing={editingAddress} />
                <EditableField label="STATE / PROVINCE" value={user.address.state} onChange={updateAddress("state")} editing={editingAddress} />
                <EditableField label="POSTAL CODE" value={user.address.postal} onChange={updateAddress("postal")} editing={editingAddress} />
                <EditableField label="COUNTRY" value={user.address.country} onChange={updateAddress("country")} editing={editingAddress} />
              </div>

              {/* Quick actions */}
              <div className="border-t border-gray-100 pt-8 flex flex-col gap-3">
                <SectionLabel>ACCOUNT ACTIONS</SectionLabel>
                {[
                  { label: "CHANGE PASSWORD", icon: "🔒" },
                  { label: "NOTIFICATION PREFERENCES", icon: "🔔" },
                  { label: "PRIVACY SETTINGS", icon: "🛡️" },
                ].map((a) => (
                  <button
                    key={a.label}
                    className="flex items-center justify-between py-3 border-b border-gray-100 text-[10px] tracking-[0.18em] text-gray-500 hover:text-black transition-colors group"
                  >
                    <span>{a.label}</span>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-300 group-hover:text-black transition-colors">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>
                ))}
                <button className="mt-4 text-[9px] tracking-[0.22em] text-gray-400 hover:text-red-500 transition-colors text-left">
                  SIGN OUT
                </button>
              </div>
            </div>

            {/* ── RIGHT: Orders ── */}
            <div className="flex-1 min-w-0">

              {/* Tabs */}
              <div className="flex gap-8 border-b border-gray-100 mb-10">
                {[
                  { id: "orders", label: "ORDER HISTORY" },
                  { id: "wishlist", label: "WISHLIST" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`text-[10px] tracking-[0.22em] pb-4 transition-colors ${
                      activeTab === tab.id
                        ? "text-black border-b-2 border-black -mb-px"
                        : "text-gray-400 hover:text-black"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {activeTab === "orders" && (
                <div className="flex flex-col gap-0">
                  {MOCK_ORDERS.map((order, idx) => (
                    <div
                      key={order.id}
                      className={`py-8 ${idx < MOCK_ORDERS.length - 1 ? "border-b border-gray-100" : ""}`}
                    >
                      {/* Order meta row */}
                      <div className="flex items-start justify-between mb-6">
                        <div>
                          <p className="text-[9px] tracking-[0.22em] text-gray-400 mb-1">ORDER REFERENCE</p>
                          <p
                            className="text-[18px] font-medium text-black uppercase"
                            style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
                          >
                            {order.id}
                          </p>
                          <p className="text-[10px] text-gray-400 mt-1">{order.date}</p>
                        </div>
                        <div className="flex flex-col items-end gap-3">
                          <StatusBadge status={order.status} />
                          <button
                            onClick={() => navigate(`/track-order/${order.id}`)}
                            className="text-[9px] tracking-[0.2em] text-black border-b border-black/30 hover:border-black pb-px transition-colors flex items-center gap-1.5"
                          >
                            TRACK ORDER
                            <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <polyline points="9 18 15 12 9 6" />
                            </svg>
                          </button>
                        </div>
                      </div>

                      {/* Items */}
                      <div className="flex flex-col gap-4">
                        {order.items.map((item) => (
                          <div key={item.name} className="flex gap-4 items-center">
                            <div className="w-[64px] h-[80px] bg-[#f6f5f3] overflow-hidden flex-shrink-0">
                              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1">
                              <p className="text-[9px] tracking-[0.18em] text-gray-400 mb-1">{item.category}</p>
                              <p
                                className="text-[15px] font-medium text-black uppercase leading-snug mb-1"
                                style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
                              >
                                {item.name}
                              </p>
                              <p className="text-[10px] text-gray-400 tracking-[0.1em]">SIZE {item.size}</p>
                            </div>
                            <p className="text-[13px] font-light text-black">{item.price}</p>
                          </div>
                        ))}
                      </div>

                      {/* Order total */}
                      <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100">
                        <p className="text-[9px] tracking-[0.2em] text-gray-400">ORDER TOTAL (INCL. TAX)</p>
                        <p
                          className="text-[18px] font-light text-black"
                          style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
                        >
                          {order.total}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "wishlist" && (
                <div className="flex flex-col items-center justify-center py-24 text-center">
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-gray-200 mb-5">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                  <p className="text-[13px] text-gray-400 mb-2">Your wishlist is empty</p>
                  <p className="text-[11px] text-gray-300 mb-7">Save pieces you love to revisit later</p>
                  <Link
                    to="/collections"
                    className="text-[10px] tracking-[0.25em] border-b border-black text-black pb-0.5 hover:opacity-60 transition-opacity"
                  >
                    EXPLORE COLLECTIONS
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Account;