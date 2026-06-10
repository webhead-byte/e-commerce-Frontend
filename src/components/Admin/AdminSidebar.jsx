// components/admin/AdminSidebar.jsx
import { NavLink, useNavigate } from "react-router-dom";
import { useUser, useLogout } from "../../hooks/useAuth";
import adminMenuItems, { adminBottomItems } from "../../configs/admin/adminmenuItem";

const AdminSidebar = () => {
  const { user } = useUser();
  const { logout } = useLogout();
  const navigate = useNavigate();

  const initials = user?.name
    ? user.name.trim().split(" ").filter(Boolean).map((p) => p[0].toUpperCase()).slice(0, 2).join("")
    : "A";

  return (
    <div
      className="sticky  left-0 top-0 h-screen flex flex-col"
      style={{
        width: "200px",
        backgroundColor: "#f5f4f0",
        borderRight: "1px solid #e8e5e0",
        fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
        // zIndex: 40,
      }}
    >
      {/* Brand */}
      <div className="px-6 pt-7 pb-5" style={{ borderBottom: "1px solid #e8e5e0" }}>
        <p
          className="text-[11px] tracking-[0.2em] font-semibold text-[#5a5a5a] mb-0.5"
        >
          MANAGEMENT
        </p>
        <p
          className="text-[10px] tracking-[0.1em] text-[#aaa]"
          style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
        >
          Luxury Atelier v1.0
        </p>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-4 pt-5 flex flex-col gap-0.5">
        {adminMenuItems.map(({ label, icon: Icon, path, comingSoon }) => (
          <div key={label} className="relative group">
            {comingSoon ? (
              <div
                className="flex items-center gap-3 px-3 py-2.5 cursor-not-allowed"
              >
                <Icon size={15} strokeWidth={1.5} className="text-[#ccc]" />
                <span className="text-[11px] tracking-[0.14em] text-[#ccc]">{label}</span>
                <span
                  className="ml-auto text-[8px] tracking-[0.1em] text-[#bbb] opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontStyle: "italic" }}
                >
                  soon
                </span>
              </div>
            ) : (
              <NavLink
                to={path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 transition-all duration-150 ${
                    isActive
                      ? "bg-[#2d2d2d] text-white"
                      : "text-[#5a5a5a] hover:text-[#2d2d2d] hover:bg-[#eceae6]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon size={15} strokeWidth={1.5} className={isActive ? "text-white" : ""} />
                    <span className="text-[11px] tracking-[0.14em] font-medium">{label}</span>
                  </>
                )}
              </NavLink>
            )}
          </div>
        ))}
      </nav>

      {/* Bottom: support + logout */}
      <div className="px-4 pb-4 flex flex-col gap-0.5" style={{ borderTop: "1px solid #e8e5e0", paddingTop: "16px" }}>
        {adminBottomItems.map(({ label, icon: Icon, path, isLogout }) => (
          <button
            key={label}
            onClick={() => isLogout ? logout() : navigate(path)}
            className="flex items-center gap-3 px-3 py-2.5 w-full text-left text-[#5a5a5a] hover:text-[#2d2d2d] hover:bg-[#eceae6] transition-all duration-150"
          >
            <Icon size={15} strokeWidth={1.5} />
            <span className="text-[11px] tracking-[0.14em] font-medium">{label}</span>
          </button>
        ))}

        {/* User chip */}
        <div className="flex items-center gap-2.5 px-3 pt-3 mt-1" style={{ borderTop: "1px solid #e8e5e0" }}>
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-white text-[10px] font-bold"
            style={{ backgroundColor: "#3a3a3a" }}
          >
            {initials}
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-[#2d2d2d] truncate">{user?.name ?? "Admin"}</p>
            <p className="text-[10px] text-[#aaa] truncate">{user?.email ?? ""}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSidebar;