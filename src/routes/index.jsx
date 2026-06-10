// routes/AppRoutes.jsx
import { Routes, Route } from "react-router-dom";
import Home        from "../pages/Home";
import Collections from "../pages/Collections";
import Bags        from "../pages/Bags";
import Accessories from "../pages/Accessories";
import Cart        from "../pages/Cart";
import Checkout    from "../pages/Checkout";
import Account     from "../pages/Account";
import TrackOrder  from "../pages/TrackOrder";
import { Login, SignUp } from "../pages/Auth";
import ProtectedRoute from "../components/Auth/ProtectedRoute";
import AdminProducts from "../pages/Admin/AdminProduct";
import AdminLayout from "../components/Admin/AdminLayout";
import { AdminProductForm } from "../pages/Admin";

// Public:  Home, Collections, Accessories, Bags  — anyone can browse
// Private: Cart, Checkout, Account              — must be logged in
// Admin:   /admin                               — must be logged in + admin role

const AppRoutes = () => {
  return (
    <Routes>
      {/* ── Public ── */}
      <Route path="/"            element={<Home />} />
      <Route path="/home"        element={<Home />} />
      <Route path="/collections" element={<Collections />} />
      <Route path="/accessories" element={<Accessories />} />
      <Route path="/bags"        element={<Bags />} />

      {/* ── Auth pages (redirect to / if already logged in is optional) ── */}
      <Route path="/auth/login"  element={<Login />} />
      <Route path="/auth/signup" element={<SignUp />} />

      {/* ── Protected — must be logged in ── */}
      <Route path="/cart"     element={<ProtectedRoute><Cart /></ProtectedRoute>} />
      <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
      <Route path="/account"  element={<ProtectedRoute><Account /></ProtectedRoute>} />
      <Route path="/track-order" element={<ProtectedRoute><TrackOrder /></ProtectedRoute>} />

      {/* ── Admin only ── */}
      {/* <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} /> */}
      {/* <Route path="/admin/dashboard" element={<AdminProducts />} /> */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="dashboard"            element={<AdminProducts />} />
        <Route path="products/new"         element={<AdminProductForm />} />  {/* ADD  */}
        <Route path="products/:id"         element={<AdminProductForm />} />  {/* VIEW */}
        <Route path="products/:id/edit"    element={<AdminProductForm />} />  {/* EDIT */}
      </Route>


      {/* <Route path="*" element={<ComingSoon page="404 — Page Not Found" />} /> */}
    </Routes>
  );
};

export default AppRoutes;