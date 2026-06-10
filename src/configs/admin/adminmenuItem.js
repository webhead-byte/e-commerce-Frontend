// config/adminMenuItems.js
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  BarChart2,
  Settings,
  LogOut,
  HelpCircle,
} from "lucide-react";

const adminMenuItems = [
  {
    label: "PRODUCTS",
    icon: Package,
    path: "/admin/products",
  },
  {
    label: "ORDERS",
    icon: ShoppingCart,
    path: "/admin/orders",
    comingSoon: true,
  },
  {
    label: "CUSTOMERS",
    icon: Users,
    path: "/admin/customers",
    comingSoon: true,
  },
  {
    label: "ANALYTICS",
    icon: BarChart2,
    path: "/admin/analytics",
    comingSoon: true,
  },
];

export const adminBottomItems = [
  { label: "SUPPORT",  icon: HelpCircle, path: "/admin/support"  },
  { label: "LOGOUT",   icon: LogOut,     path: null, isLogout: true },
];

export default adminMenuItems;