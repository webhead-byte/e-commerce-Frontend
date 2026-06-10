// pages/Auth/Login.jsx
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuthContext } from "../../context/AuthContext";
import { extractError, extractFieldError } from "../../utils/errorhandler";


// const extractError = (err) => {
//   if (err?.errors?.length) return err.errors[0];
//   return err?.message ?? 'Something went wrong.';
// };

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuthContext();

  // Where to go after login — defaults to home, or back to the page that
  // triggered the ProtectedRoute redirect (e.g. /cart)
  const from = location.state?.from?.pathname ?? '/';

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!email) errs.email = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email = "Enter a valid email.";
    if (!password) errs.password = "Password is required.";
    return errs;
  };

  const handleSubmit = async () => {
    const errs = validate();
    if (Object.keys(errs).length) { setFieldErrors(errs); return; }
    setFieldErrors({});
    setError(null);
    setLoading(true);
    try {
      const user = await login({ email, password });
      navigate(user.role === 'admin' ? '/admin/dashboard' : from, { replace: true });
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
      <div className="pt-10 pb-6 flex justify-center">
        <span
          className="tracking-[0.3em] font-medium text-[#3a3a3a] cursor-pointer"
          style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: "20px" }}
          onClick={() => navigate("/")}
        >
          ATELIER
        </span>
      </div>

      <div className="flex-1 flex items-start justify-center px-4 pt-12 pb-20">
        <div className="w-full max-w-[420px]">
          <div className="mb-10">
            <h1
              className="font-semibold text-[#2d2d2d] mb-2"
              style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: "34px" }}
            >
              WELCOME BACK
            </h1>
            <p className="text-[13px] text-[#888] leading-relaxed">
              Enter your credentials to access your atelier account.
            </p>
          </div>

          {error && (
            <div className="mb-6 px-4 py-3 bg-red-50 border border-red-200 text-[12px] text-red-600 tracking-wide">
              {error}
            </div>
          )}

          <div className="flex flex-col gap-7">
            <div>
              <label className="block text-[10px] tracking-[0.2em] text-[#888] mb-2 font-medium">
                EMAIL OR MOBILE
              </label>
              <input
                type="text"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setFieldErrors((p) => ({ ...p, email: null })); }}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                className={inputClass("email")}
              />
              {fieldErrors.email && <p className="mt-1 text-[11px] text-red-500">{fieldErrors.email}</p>}
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-[10px] tracking-[0.2em] text-[#888] font-medium">PASSWORD</label>
                <button type="button" className="text-[10px] tracking-[0.15em] text-[#888] hover:text-[#3a3a3a] transition-colors">
                  FORGOT PASSWORD?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setFieldErrors((p) => ({ ...p, password: null })); }}
                  onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                  className={`${inputClass("password")} pr-8`}
                />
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

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full mt-10 py-4 text-[11px] tracking-[0.2em] font-medium text-white transition-opacity duration-200 hover:opacity-90 disabled:opacity-60"
            style={{ backgroundColor: "#5a5a5a" }}
          >
            {loading ? "SIGNING IN..." : "SIGN IN"}
          </button>

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-[#ddd]" />
            <span className="text-[10px] tracking-[0.15em] text-[#bbb]">OR</span>
            <div className="flex-1 h-px bg-[#ddd]" />
          </div>

          <button className="w-full border border-[#ddd] py-4 text-[11px] tracking-[0.15em] text-[#5a5a5a] hover:border-[#aaa] transition-colors duration-200 flex items-center justify-center gap-3">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 7l-10 7L2 7" />
            </svg>
            CONTINUE WITH GOOGLE
          </button>

          <p className="text-center text-[12px] text-[#999] mt-8">
            Don't have an account?{" "}
            <button onClick={() => navigate("/auth/signup")} className="text-[#3a3a3a] font-medium hover:underline underline-offset-2">
              Create One
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;