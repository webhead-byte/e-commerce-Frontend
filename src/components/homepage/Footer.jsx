import { Link } from "react-router-dom";

const Footer = () => {
  const links = {
    Help: ["FAQs", "Store Locator", "Size Guide", "Track Order", "Returns"],
    Company: ["About Us", "Sustainability", "Press", "Careers", "Contact"],
    Legal: ["Privacy Policy", "Cookie Policy", "Terms & Conditions", "Accessibility"],
  };

  return (
    <footer className="bg-white border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-[1440px] mx-auto px-6">
        {/* Top grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {/* Brand col */}
          <div className="col-span-2 md:col-span-1">
            <p className="font-display text-2xl tracking-[0.12em] mb-4">MANGO</p>
            <p className="text-[13px] text-gray-500 leading-relaxed max-w-[200px]">
              Born on the shores of the Mediterranean. Designed for the modern individual.
            </p>
            <div className="flex gap-4 mt-6">
              {["Instagram", "Pinterest", "TikTok"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-[10px] tracking-[0.15em] text-gray-400 hover:text-black transition-colors duration-200"
                >
                  {social.toUpperCase()}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <p className="text-[10px] tracking-[0.2em] font-medium text-black mb-5">
                {category.toUpperCase()}
              </p>
              <ul className="flex flex-col gap-3">
                {items.map((item) => (
                  <li key={item}>
                    <Link
                      to="#"
                      className="text-[13px] text-gray-500 hover:text-black transition-colors duration-200"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="border-t border-gray-100 pt-10 mb-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="font-display text-xl mb-1">Join our world</p>
              <p className="text-[13px] text-gray-500">
                Sign up for daily access to new collections and exclusive editorial content.
              </p>
            </div>
            <div className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="border border-gray-300 text-[13px] px-4 py-3 outline-none focus:border-black transition-colors w-full md:w-72 placeholder:text-gray-400"
              />
              <button className="bg-black text-white text-[10px] tracking-[0.18em] px-6 py-3 hover:bg-gray-800 transition-colors whitespace-nowrap">
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-100 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-[11px] text-gray-400 tracking-wide">
            © 2025 MANGO ALL RIGHTS RESERVED
          </p>
          <div className="flex gap-6">
            {["Help", "Store Locator", "Privacy Policy", "Sustainability", "Contact"].map((item) => (
              <Link
                key={item}
                to="#"
                className="text-[11px] text-gray-400 hover:text-black transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;