// pages/admin/AdminProducts.jsx
import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Download, Plus, Pencil, Trash2, RefreshCw, AlertCircle } from "lucide-react";
import { useProducts } from "../../hooks/admin/useProducts";
import productService from "../../services/admin/productServices";
import { extractError } from "../../utils/errorHandler";

const ITEMS_PER_PAGE = 6;

const TAB_FILTER = {
  "ALL ITEMS":    {},
  "ACTIVE":       { status: "active" },
  "OUT OF STOCK": { stock: 0 },
  "ARCHIVED":     { is_active: false },
};
const TABS = Object.keys(TAB_FILTER);

const AdminProducts = () => {
  const navigate = useNavigate();

  const [tab,         setTab]         = useState("ALL ITEMS");
  const [search,      setSearch]      = useState("");
  const [page,        setPage]        = useState(1);
  const [deleteId,    setDeleteId]    = useState(null);
  const [deleting,    setDeleting]    = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  const { products, total, loading, error, refetch } = useProducts({
    search: search || undefined,
    page,
    limit: ITEMS_PER_PAGE,
    ...TAB_FILTER[tab],
  });

  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);
  const totalValue = products.reduce((s, p) => s + (p.price ?? 0) * (p.stock ?? 0), 0);
  const lowStock   = products.filter((p) => p.stock > 0 && p.stock <= 8).length;

  const handleDelete = useCallback(async () => {
    if (!deleteId) return;
    setDeleting(true);
    setDeleteError(null);
    try {
      await productService.remove(deleteId);
      setDeleteId(null);
      refetch();
    } catch (err) {
      setDeleteError(extractError(err));
    } finally {
      setDeleting(false);
    }
  }, [deleteId, refetch]);

  const primaryImage = (p) =>
    p.images?.find((i) => i.is_primary)?.image_url ??
    p.images?.[0]?.image_url ??
    p.image_url ?? null;

  const statusLabel = (p) => (p.is_active === false ? "INACTIVE" : "ACTIVE");

  return (
    <div className="px-10 py-10" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}>

      {/* Top bar */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <p className="text-[10px] tracking-[0.2em] text-[#aaa] mb-1">VAULT MANAGEMENT</p>
          <h1 className="text-[38px] font-medium text-[#1a1a1a] leading-none"
            style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}>
            Product Inventory
          </h1>
        </div>
        <div className="flex items-center gap-3 mt-2">
          <button onClick={refetch}
            className="w-9 h-9 flex items-center justify-center border border-[#d0cdc7] text-[#5a5a5a] hover:border-[#3a3a3a] transition-colors"
            title="Refresh">
            <RefreshCw size={13} strokeWidth={1.5} className={loading ? "animate-spin" : ""} />
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 border border-[#d0cdc7] text-[10px] tracking-[0.15em] text-[#5a5a5a] hover:border-[#3a3a3a] transition-colors">
            <Download size={13} strokeWidth={1.5} /> EXPORT CSV
          </button>
          <button onClick={() => navigate("/admin/products/new")}
            className="flex items-center gap-2 px-5 py-2.5 text-[10px] tracking-[0.15em] text-white hover:opacity-90 transition-opacity"
            style={{ backgroundColor: "#2d2d2d" }}>
            <Plus size={13} strokeWidth={2} /> ADD NEW PRODUCT
          </button>
        </div>
      </div>

      {/* API error */}
      {error && (
        <div className="mb-6 flex items-center gap-3 px-5 py-3.5 bg-red-50 border border-red-200">
          <AlertCircle size={14} className="text-red-500 flex-shrink-0" strokeWidth={1.5} />
          <p className="text-[12px] text-red-600">{error}</p>
          <button onClick={refetch} className="ml-auto text-[10px] tracking-[0.12em] text-red-500 hover:text-red-700 underline">RETRY</button>
        </div>
      )}

      {/* Stat cards */}
      <div className="grid grid-cols-3 gap-0 mb-8 border border-[#e8e5e0]">
        {[
          { label: "TOTAL SKU COUNT",  value: total.toLocaleString(), accent: false },
          { label: "INVENTORY VALUE",  value: `$${totalValue.toLocaleString("en-US", { minimumFractionDigits: 2 })}`, accent: false },
          { label: "LOW STOCK ALERTS", value: lowStock, accent: true },
        ].map(({ label, value, accent }, i) => (
          <div key={label} className="px-8 py-6" style={{ borderLeft: i > 0 ? "1px solid #e8e5e0" : "none" }}>
            <p className="text-[10px] tracking-[0.18em] text-[#aaa] mb-3">{label}</p>
            <p className="text-[32px] font-medium leading-none"
              style={{ fontFamily: "Cormorant Garamond, Georgia, serif", color: accent ? "#c0392b" : "#1a1a1a" }}>
              {loading ? "—" : value}
            </p>
          </div>
        ))}
      </div>

      {/* Table card */}
      <div className="bg-white border border-[#e8e5e0]">
        {/* Tabs + search */}
        <div className="flex items-center justify-between px-6 pt-5 border-b border-[#e8e5e0]">
          <div className="flex items-end gap-6">
            {TABS.map((t) => (
              <button key={t} onClick={() => { setTab(t); setPage(1); }}
                className={`pb-3 text-[10px] tracking-[0.15em] transition-colors border-b-2 ${
                  tab === t ? "border-[#2d2d2d] text-[#2d2d2d] font-medium" : "border-transparent text-[#aaa] hover:text-[#5a5a5a]"
                }`}>
                {t}
              </button>
            ))}
          </div>
          <div className="relative mb-2">
            <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#bbb]" strokeWidth={1.5} />
            <input type="text" placeholder="Search products..." value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="pl-8 pr-4 py-2 border border-[#e8e5e0] text-[11px] text-[#3a3a3a] outline-none focus:border-[#3a3a3a] transition-colors w-52 placeholder:text-[#ccc]" />
          </div>
        </div>

        {/* Table */}
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: "1px solid #e8e5e0" }}>
              {["ID", "PRODUCT NAME", "CATEGORY", "PRICE", "STOCK", "STATUS", "ACTIONS"].map((h) => (
                <th key={h} className="px-6 py-3 text-left text-[9px] tracking-[0.18em] text-[#aaa] font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {/* Skeleton */}
            {loading && Array.from({ length: 4 }).map((_, i) => (
              <tr key={i} style={{ borderBottom: "1px solid #f0ede8" }}>
                {[60, 140, 80, 60, 40, 60, 60].map((w, j) => (
                  <td key={j} className="px-6 py-4">
                    <div className="h-3 rounded bg-[#f0ede8] animate-pulse" style={{ width: w }} />
                  </td>
                ))}
              </tr>
            ))}

            {!loading && products.length === 0 && (
              <tr>
                <td colSpan={7} className="px-6 py-16 text-center text-[12px] text-[#bbb] tracking-wide">
                  No products found.
                </td>
              </tr>
            )}

            {!loading && products.map((product) => {
              const img    = primaryImage(product);
              const status = statusLabel(product);
              return (
                <tr key={product.id} style={{ borderBottom: "1px solid #f0ede8" }}
                  className="group hover:bg-[#faf9f7] transition-colors cursor-pointer"
                  onClick={() => navigate(`/admin/products/${product.id}`)}>
                  <td className="px-6 py-4">
                    <span className="text-[10px] tracking-[0.08em] text-[#aaa]">#{product.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {img
                        ? <img src={img} alt={product.name} className="w-9 h-9 object-cover flex-shrink-0" style={{ backgroundColor: "#f5f4f0" }} />
                        : <div className="w-9 h-9 flex-shrink-0 bg-[#f0ede8]" />
                      }
                      <div>
                        <span className="text-[12px] text-[#2d2d2d] font-medium leading-tight block">{product.name}</span>
                        {product.brand && <span className="text-[10px] text-[#bbb]">{product.brand}</span>}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[10px] tracking-[0.12em] text-[#888]">{product.category_name ?? "—"}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[12px] text-[#2d2d2d]">
                      ${Number(product.price).toLocaleString("en-US", { minimumFractionDigits: 2 })}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center justify-center w-9 h-7 text-[11px] font-medium"
                      style={{
                        backgroundColor: product.stock === 0 ? "#fde8e8" : product.stock <= 8 ? "#fef3cd" : "#f0ede8",
                        color: product.stock === 0 ? "#c0392b" : product.stock <= 8 ? "#92640a" : "#5a5a5a",
                      }}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: status === "ACTIVE" ? "#27ae60" : "#bbb" }} />
                      <span className="text-[10px] tracking-[0.12em] text-[#888]">{status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={(e) => e.stopPropagation()}>
                      <button onClick={() => navigate(`/admin/products/${product.id}/edit`)}
                        className="p-1.5 hover:bg-[#e8e5e0] transition-colors" title="Edit">
                        <Pencil size={13} strokeWidth={1.5} className="text-[#5a5a5a]" />
                      </button>
                      <button onClick={() => { setDeleteId(product.id); setDeleteError(null); }}
                        className="p-1.5 hover:bg-red-50 transition-colors" title="Delete">
                        <Trash2 size={13} strokeWidth={1.5} className="text-red-400" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4" style={{ borderTop: "1px solid #e8e5e0" }}>
          <p className="text-[10px] tracking-[0.12em] text-[#aaa]">
            {loading ? "Loading…" : `SHOWING ${Math.min((page - 1) * ITEMS_PER_PAGE + 1, total)} TO ${Math.min(page * ITEMS_PER_PAGE, total)} OF ${total} PRODUCTS`}
          </p>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}
              className="w-7 h-7 flex items-center justify-center border border-[#e8e5e0] text-[#888] hover:border-[#3a3a3a] disabled:opacity-30 transition-colors text-[11px]">‹</button>
            {Array.from({ length: Math.min(totalPages || 1, 5) }, (_, i) => i + 1).map((p) => (
              <button key={p} onClick={() => setPage(p)}
                className="w-7 h-7 flex items-center justify-center border text-[11px] transition-colors"
                style={{ borderColor: page === p ? "#2d2d2d" : "#e8e5e0", backgroundColor: page === p ? "#2d2d2d" : "white", color: page === p ? "white" : "#888" }}>
                {p}
              </button>
            ))}
            <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages || totalPages === 0}
              className="w-7 h-7 flex items-center justify-center border border-[#e8e5e0] text-[#888] hover:border-[#3a3a3a] disabled:opacity-30 transition-colors text-[11px]">›</button>
          </div>
        </div>
      </div>

      {/* Delete modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: "rgba(0,0,0,0.3)" }}>
          <div className="bg-white p-8 w-80" style={{ border: "1px solid #e8e5e0" }}>
            <h3 className="text-[22px] font-medium text-[#2d2d2d] mb-2"
              style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}>Delete Product?</h3>
            <p className="text-[12px] text-[#888] mb-6 leading-relaxed">
              This action cannot be undone. The product will be permanently removed from inventory.
            </p>
            {deleteError && <p className="mb-4 text-[11px] text-red-500 bg-red-50 px-3 py-2">{deleteError}</p>}
            <div className="flex gap-3">
              <button onClick={() => { setDeleteId(null); setDeleteError(null); }} disabled={deleting}
                className="flex-1 py-3 border border-[#d0cdc7] text-[10px] tracking-[0.15em] text-[#5a5a5a] hover:border-[#3a3a3a] transition-colors disabled:opacity-50">
                CANCEL
              </button>
              <button onClick={handleDelete} disabled={deleting}
                className="flex-1 py-3 text-[10px] tracking-[0.15em] text-white hover:opacity-90 transition-opacity disabled:opacity-60"
                style={{ backgroundColor: "#c0392b" }}>
                {deleting ? "DELETING…" : "DELETE"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;