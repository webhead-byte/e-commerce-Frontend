// pages/Auth/SignUp.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../../context/AuthContext";
import { extractError, extractFieldError } from "../../utils/errorhandler";


// const extractError = (err) => {
//   if (err?.errors?.length) return err.errors[0];
//   return err?.message ?? 'Something went wrong.';
// };

const SignUp = () => {
  const navigate = useNavigate();
  const { register } = useAuthContext();

  const [form, setForm] = useState({ name: "", phone: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setFieldErrors((prev) => ({ ...prev, [field]: null }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name || form.name.trim().length < 2) errs.name = "Name must be at least 2 characters.";
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) errs.email = "Enter a valid email address.";
    if (!form.password || form.password.length < 8) errs.password = "Password must be at least 8 characters.";
    if (form.phone && !/^\+?[0-9\s\-()\s]{7,20}$/.test(form.phone)) errs.phone = "Enter a valid phone number.";
    return errs;
  };

  const handleSubmit = async () => {
    const errs = validate();
    if (Object.keys(errs).length) { setFieldErrors(errs); return; }
    setFieldErrors({});
    setError(null);
    setLoading(true);
    try {
      await register({ name: form.name, email: form.email, password: form.password, phone: form.phone });
      navigate('/', { replace: true });
    } catch (err) {
      setError(extractError(err));
      setFieldErrors(extractFieldError(err)); 
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (field) =>
    `w-full bg-transparent border-0 border-b text-[13px] text-[#3a3a3a] py-2.5 outline-none placeholder:text-[#bbb] transition-colors duration-200 ${fieldErrors[field] ? "border-red-400" : "border-[#d0cdc7] focus:border-[#3a3a3a]"
    }`;

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "#f5f4f0", fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
    >
      <div className="pt-10 pb-2 flex justify-center">
        <span
          className="tracking-[0.3em] font-medium text-[#3a3a3a] cursor-pointer"
          style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: "20px" }}
          onClick={() => navigate("/")}
        >
          ATELIER
        </span>
      </div>

      <div className="flex-1 flex items-start justify-center px-4 pt-10 pb-16">
        <div className="w-full max-w-[420px]">
          <div className="mb-9">
            <h1 className="font-semibold text-[#2d2d2d] mb-2"
              style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: "34px" }}>
              CREATE ACCOUNT
            </h1>
            <p className="text-[13px] text-[#888] leading-relaxed">
              Enter your details to become a member of ATELIER.
            </p>
          </div>

          {error && (
            <div className="mb-6 px-4 py-3 bg-red-50 border border-red-200 text-[12px] text-red-600 tracking-wide">
              {error}
            </div>
          )}

          <div className="flex flex-col gap-7">
            <div>
              <label className="block text-[10px] tracking-[0.2em] text-[#888] mb-2 font-medium">FULL NAME</label>
              <input type="text" placeholder="Alexander Vauthier" value={form.name}
                onChange={handleChange("name")} onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                className={inputClass("name")} />
              {fieldErrors.name && <p className="mt-1 text-[11px] text-red-500">{fieldErrors.name}</p>}
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.2em] text-[#888] mb-2 font-medium">
                MOBILE NUMBER <span className="text-[#bbb] normal-case tracking-normal text-[10px]">(optional)</span>
              </label>
              <input type="tel" placeholder="+1 (555) 000-0000" value={form.phone}
                onChange={handleChange("phone")} onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                className={inputClass("phone")} />
              {fieldErrors.phone && <p className="mt-1 text-[11px] text-red-500">{fieldErrors.phone}</p>}
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.2em] text-[#888] mb-2 font-medium">EMAIL ADDRESS</label>
              <input type="email" placeholder="atelier@domain.com" value={form.email}
                onChange={handleChange("email")} onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                className={inputClass("email")} />
              {fieldErrors.email && <p className="mt-1 text-[11px] text-red-500">{fieldErrors.email}</p>}
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.2em] text-[#888] mb-2 font-medium">PASSWORD</label>
              <div className="relative">
                <input type={showPassword ? "text" : "password"} placeholder="Min. 8 characters"
                  value={form.password} onChange={handleChange("password")}
                  onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                  className={`${inputClass("password")} pr-8`} />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-[#aaa] hover:text-[#3a3a3a] transition-colors">
                  {showPassword ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
              {fieldErrors.password && <p className="mt-1 text-[11px] text-red-500">{fieldErrors.password}</p>}
            </div>
          </div>

          <button onClick={handleSubmit} disabled={loading}
            className="w-full mt-10 py-4 text-[11px] tracking-[0.2em] font-medium text-white transition-opacity duration-200 hover:opacity-90 disabled:opacity-60"
            style={{ backgroundColor: "#5a5a5a" }}>
            {loading ? "REGISTERING..." : "REGISTER ACCOUNT"}
          </button>

          <div className="flex items-center justify-between mt-5">
            <span className="text-[10px] tracking-[0.18em] text-[#999]">ALREADY A MEMBER?</span>
            <button onClick={() => navigate("/auth/login")}
              className="text-[10px] tracking-[0.18em] text-[#3a3a3a] font-medium hover:underline underline-offset-2">
              SIGN IN
            </button>
          </div>

          <div className="grid grid-cols-2 gap-8 mt-14 pt-10 border-t border-[#e0ddd7]">
            <div>
              <p className="text-[9px] tracking-[0.2em] text-[#aaa] mb-2 font-medium uppercase">Secure Verification</p>
              <p className="text-[11px] text-[#999] leading-relaxed">All personal data is encrypted and managed under EU GDPR guidelines.</p>
            </div>
            <div>
              <p className="text-[9px] tracking-[0.2em] text-[#aaa] mb-2 font-medium uppercase">Concierge Support</p>
              <p className="text-[11px] text-[#999] leading-relaxed">Need assistance? Reach our experts at +1 800 LUXURY.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;