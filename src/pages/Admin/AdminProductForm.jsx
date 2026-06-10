// pages/admin/AdminProductForm.jsx
// Modes:
//   /admin/products/new        → ADD
//   /admin/products/:id        → VIEW
//   /admin/products/:id/edit   → EDIT

import { useState, useEffect } from "react";
import {
  ArrowLeft, Pencil, Trash2, Save, X, Tag, Plus,
  Package, DollarSign, Hash, Image as ImageIcon,
  AlignLeft, CheckCircle, AlertCircle, Loader,
} from "lucide-react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
// import {
//     ArrowLeft, Pencil, Trash2, Save, X, Tag,
//     Package, DollarSign, Hash, Image as ImageIcon,
//     AlignLeft, CheckCircle, AlertCircle, Loader,
// } from "lucide-react";
import { useProduct, useProductTypes } from "../../hooks/admin/useProduct";
import productService from "../../services/admin/productServices";
import { extractError } from "../../utils/errorHandler";
// import { useProduct,  } from "../../hooks/admin/useProduct";

// ── Constants ─────────────────────────────────────────────────────────────────
const CATEGORIES = ["OUTERWEAR", "TAILORING", "KNITWEAR", "ACCESSORIES", "FOOTWEAR", "BAGS"];
const STATUSES = ["ACTIVE", "INACTIVE", "ARCHIVED"];
const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

const EMPTY_FORM = {
    name: "", description: "", price: "", stock: "",
    brand: "", material: "", origin: "",
    category_id: "", product_type: "", status: "ACTIVE",
    image_url: "",
    sizes: [],
};

// ── Field — defined OUTSIDE component to avoid remount on re-render ───────────
const Field = ({ label, icon: Icon, children }) => (
    <div>
        <label className="flex items-center gap-1.5 text-[9px] tracking-[0.2em] text-[#aaa] mb-2 font-medium">
            {Icon && <Icon size={11} strokeWidth={1.5} />}
            {label}
        </label>
        {children}
    </div>
);

// ─────────────────────────────────────────────────────────────────────────────
const AdminProductForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const location = useLocation();

    const isNew = !id;
    const isEdit = !isNew && location.pathname.endsWith("/edit");
    const isView = !isNew && !isEdit;
    const readonly = isView;

    // ── Load existing product ─────────────────────────────────────────────────
    const { product, loading: fetching, error: fetchError } = useProduct(isNew ? null : id);
    const { types, loading: typesLoading, createType } = useProductTypes();

    const [form, setForm] = useState(EMPTY_FORM);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [saved, setSaved] = useState(false);
    const [saveError, setSaveError] = useState(null);
    const [deleteError, setDeleteError] = useState(null);

    // Populate form once product loads
    useEffect(() => {
        if (!product) return;
        const primaryImg =
            product.images?.find((i) => i.is_primary)?.image_url ??
            product.images?.[0]?.image_url ?? "";

        setForm({
            name: product.name ?? "",
            description: product.description ?? "",
            price: product.price ?? "",
            stock: product.stock ?? "",
            brand: product.brand ?? "",
            material: product.material ?? "",
            origin: product.origin ?? "",
            category_id: product.category_id ?? "",
            product_type: product.product_type ?? "",
            status: product.is_active === false ? "INACTIVE" : "ACTIVE",
            image_url: primaryImg,
            sizes: product.sizes ?? [],
        });
    }, [product]);

    const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

    const toggleSize = (size) =>
        setForm((f) => ({
            ...f,
            sizes: f.sizes.includes(size) ? f.sizes.filter((s) => s !== size) : [...f.sizes, size],
        }));

    // ── Save (create or update) ───────────────────────────────────────────────
    const handleSave = async () => {
        setSaving(true);
        setSaveError(null);
        try {
            const payload = {
                name: form.name,
                description: form.description || undefined,
                price: Number(form.price),
                stock: Number(form.stock),
                brand: form.brand || undefined,
                material: form.material || undefined,
                origin: form.origin || undefined,
                category_id: Number(form.category_id) || undefined,
                product_type: Number(form.product_type) || undefined,
                is_active: form.status === "ACTIVE",
            };

            if (isNew) {
                const res = await productService.create(payload);
                const newId = res.data?.id ?? res.id;

                // Upload primary image if provided
                if (form.image_url && newId) {
                    await productService.addImages(newId, [{ image_url: form.image_url, is_primary: true }]);
                }
                // Upload sizes
                if (form.sizes.length && newId) {
                    await productService.addSizes(newId, form.sizes);
                }

                setSaved(true);
                setTimeout(() => navigate("/admin/dashboard"), 900);
            } else {
                await productService.update(id, payload);

                // Replace images if changed
                if (form.image_url !== (product?.images?.find((i) => i.is_primary)?.image_url ?? "")) {
                    await productService.deleteImages(id);
                    if (form.image_url) {
                        await productService.addImages(id, [{ image_url: form.image_url, is_primary: true }]);
                    }
                }

                setSaved(true);
                setTimeout(() => {
                    setSaved(false);
                    navigate(`/admin/products/${id}`);
                }, 900);
            }
        } catch (err) {
            setSaveError(extractError(err));
        } finally {
            setSaving(false);
        }
    };

    // ── Delete ────────────────────────────────────────────────────────────────
    const handleDelete = async () => {
        setDeleting(true);
        setDeleteError(null);
        try {
            await productService.remove(id);
            navigate("/admin/dashboard");
        } catch (err) {
            setDeleteError(extractError(err));
            setDeleting(false);
        }
    };

    const handleCancel = () => {
        if (isNew) navigate("/admin/dashboard");
        else navigate(`/admin/products/${id}`);
    };

    // ── Derived display ───────────────────────────────────────────────────────
    const pageTitle =
        isNew ? "Add New Product" :
            isEdit ? "Edit Product" :
                product?.name ?? "Product Detail";

    const crumb =
        isNew ? "NEW PRODUCT" :
            isEdit ? "EDITING" :
                "VIEW DETAIL";

    const inputBase = "w-full px-4 py-3 border text-[13px] text-[#2d2d2d] outline-none transition-colors";
    const inputCls = `${inputBase} ${readonly ? "border-transparent bg-[#f5f4f0] text-[#3a3a3a] cursor-default" : "border-[#e8e5e0] bg-white focus:border-[#2d2d2d]"}`;

    // ── Full-page loading / error state ──────────────────────────────────────
    if (!isNew && fetching) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <Loader size={20} className="animate-spin text-[#aaa]" strokeWidth={1.5} />
            </div>
        );
    }

    if (!isNew && fetchError) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen gap-4">
                <AlertCircle size={24} className="text-red-400" strokeWidth={1.5} />
                <p className="text-[13px] text-[#888]">{fetchError}</p>
                <button onClick={() => navigate("/admin/dashboard")}
                    className="text-[10px] tracking-[0.15em] text-[#5a5a5a] border border-[#e8e5e0] px-5 py-2.5 hover:border-[#3a3a3a] transition-colors">
                    BACK TO PRODUCTS
                </button>
            </div>
        );
    }

    // ─────────────────────────────────────────────────────────────────────────
    return (
        <div className="min-h-screen px-10 py-10"
            style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", backgroundColor: "#faf9f7" }}>

            {/* Top bar */}
            <div className="flex items-start justify-between mb-8">
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate("/admin/dashboard")}
                        className="w-9 h-9 flex items-center justify-center border border-[#e8e5e0] hover:border-[#3a3a3a] transition-colors text-[#5a5a5a]">
                        <ArrowLeft size={15} strokeWidth={1.5} />
                    </button>
                    <div>
                        <p className="text-[9px] tracking-[0.22em] text-[#aaa] mb-0.5">
                            VAULT MANAGEMENT / PRODUCTS / <span className="text-[#5a5a5a]">{crumb}</span>
                        </p>
                        <h1 className="text-[34px] font-medium text-[#1a1a1a] leading-none"
                            style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}>
                            {pageTitle}
                        </h1>
                    </div>
                </div>

                <div className="flex items-center gap-2.5 mt-2">
                    {isView && (
                        <>
                            <button onClick={() => navigate(`/admin/products/${id}/edit`)}
                                className="flex items-center gap-2 px-5 py-2.5 border border-[#2d2d2d] text-[10px] tracking-[0.15em] text-[#2d2d2d] hover:bg-[#2d2d2d] hover:text-white transition-all">
                                <Pencil size={12} strokeWidth={1.5} /> EDIT PRODUCT
                            </button>
                            <button onClick={() => setDeleteOpen(true)}
                                className="flex items-center gap-2 px-5 py-2.5 border border-red-300 text-[10px] tracking-[0.15em] text-red-500 hover:bg-red-50 transition-all">
                                <Trash2 size={12} strokeWidth={1.5} /> DELETE
                            </button>
                        </>
                    )}
                    {(isNew || isEdit) && (
                        <>
                            <button onClick={handleCancel} disabled={saving}
                                className="flex items-center gap-2 px-5 py-2.5 border border-[#d0cdc7] text-[10px] tracking-[0.15em] text-[#5a5a5a] hover:border-[#3a3a3a] transition-colors disabled:opacity-50">
                                <X size={12} strokeWidth={1.5} /> CANCEL
                            </button>
                            <button onClick={handleSave} disabled={saving}
                                className="flex items-center gap-2 px-5 py-2.5 text-[10px] tracking-[0.15em] text-white transition-all disabled:opacity-60"
                                style={{ backgroundColor: saved ? "#27ae60" : "#2d2d2d" }}>
                                {saving
                                    ? <><Loader size={12} className="animate-spin" /> SAVING…</>
                                    : saved
                                        ? <><CheckCircle size={12} strokeWidth={2} /> SAVED!</>
                                        : <><Save size={12} strokeWidth={1.5} /> {isNew ? "CREATE PRODUCT" : "SAVE CHANGES"}</>
                                }
                            </button>
                        </>
                    )}
                </div>
            </div>

            {/* Save error */}
            {saveError && (
                <div className="mb-6 flex items-center gap-3 px-5 py-3.5 bg-red-50 border border-red-200">
                    <AlertCircle size={14} className="text-red-500 flex-shrink-0" strokeWidth={1.5} />
                    <p className="text-[12px] text-red-600">{saveError}</p>
                </div>
            )}

            {/* Status badge */}
            {!isNew && (
                <div className="flex items-center gap-3 mb-8">
                    <span className="text-[9px] tracking-[0.18em] text-[#aaa]">STATUS</span>
                    <span className="flex items-center gap-1.5 px-3 py-1 text-[9px] tracking-[0.14em] font-medium"
                        style={{
                            backgroundColor: form.status === "ACTIVE" ? "#edf7f0" : "#f5f4f0",
                            color: form.status === "ACTIVE" ? "#27ae60" : "#888",
                        }}>
                        <span className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: form.status === "ACTIVE" ? "#27ae60" : "#bbb" }} />
                        {form.status}
                    </span>
                    <span className="text-[9px] tracking-[0.14em] text-[#bbb]">#{id}</span>
                </div>
            )}

            {/* Body */}
            <div className="grid grid-cols-3 gap-6">

                {/* Left: image + quick stats */}
                <div className="col-span-1 flex flex-col gap-4">
                    <div className="w-full aspect-square border border-[#e8e5e0] overflow-hidden flex items-center justify-center relative"
                        style={{ backgroundColor: "#f5f4f0" }}>
                        {form.image_url ? (
                            <img src={form.image_url} alt={form.name} className="w-full h-full object-cover" />
                        ) : (
                            <div className="flex flex-col items-center gap-2 text-[#ccc]">
                                <ImageIcon size={32} strokeWidth={1} />
                                <span className="text-[10px] tracking-[0.14em]">NO IMAGE</span>
                            </div>
                        )}
                        {isView && form.stock === 0 && (
                            <div className="absolute top-3 left-3 px-2.5 py-1 text-[9px] tracking-[0.14em] text-white font-medium"
                                style={{ backgroundColor: "#c0392b" }}>
                                OUT OF STOCK
                            </div>
                        )}
                    </div>

                    {!readonly && (
                        <Field label="IMAGE URL" icon={ImageIcon}>
                            <input type="text" value={form.image_url} onChange={set("image_url")}
                                placeholder="https://…" className={inputCls} />
                        </Field>
                    )}

                    {isView && (
                        <div className="border border-[#e8e5e0] bg-white divide-y divide-[#f0ede8]">
                            {[
                                { label: "CATEGORY", value: product?.category_name ?? "—" },
                                { label: "PRICE", value: `$${Number(form.price).toLocaleString("en-US", { minimumFractionDigits: 2 })}` },
                                { label: "STOCK", value: form.stock },
                                { label: "BRAND", value: form.brand || "—" },
                                { label: "MATERIAL", value: form.material || "—" },
                            ].map(({ label, value }) => (
                                <div key={label} className="flex items-center justify-between px-5 py-3.5">
                                    <span className="text-[9px] tracking-[0.18em] text-[#aaa]">{label}</span>
                                    <span className="text-[12px] font-medium"
                                        style={{ color: label === "STOCK" && form.stock === 0 ? "#c0392b" : label === "STOCK" && form.stock <= 8 ? "#92640a" : "#2d2d2d" }}>
                                        {value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Right: form */}
                <div className="col-span-2 bg-white border border-[#e8e5e0] p-8 flex flex-col gap-6">

                    <Field label="PRODUCT NAME" icon={Tag}>
                        <input type="text" value={form.name} onChange={set("name")}
                            placeholder="e.g. Structured Wool Overcoat" readOnly={readonly} className={inputCls} />
                    </Field>

                    <Field label="DESCRIPTION" icon={AlignLeft}>
                        <textarea value={form.description} onChange={set("description")}
                            placeholder="Materials, cut, fit details…" readOnly={readonly}
                            rows={4} className={`${inputCls} resize-none leading-relaxed`} />
                    </Field>

                    <div className="grid grid-cols-2 gap-5">
                        <Field label="CATEGORY ID" icon={Package}>
                            <input type="number" value={form.category_id} onChange={set("category_id")}
                                placeholder="e.g. 1" readOnly={readonly} className={inputCls} min={1} />
                        </Field>

                        <Field label="STATUS" icon={CheckCircle}>
                            {readonly ? (
                                <div className={inputCls}>{form.status}</div>
                            ) : (
                                <select value={form.status} onChange={set("status")} className={inputCls}>
                                    {STATUSES.map((s) => <option key={s}>{s}</option>)}
                                </select>
                            )}
                        </Field>
                    </div>

                    <Field label="PRODUCT TYPE" icon={Package}>
                        {readonly ? (
                            <div className={inputCls}>
                                {types.find((t) => t.id === Number(form.product_type))?.name ?? "—"}
                            </div>
                        ) : (
                            <div className="flex gap-2">
                                <select
                                    value={form.product_type}
                                    onChange={set("product_type")}
                                    disabled={typesLoading}
                                    className={`${inputCls} flex-1`}>
                                    <option value="">— Select type —</option>
                                    {types.map((t) => (
                                        <option key={t.id} value={t.id}>{t.name}</option>
                                    ))}
                                </select>
                                <button
                                    type="button"
                                    title="Add new type"
                                    onClick={async () => {
                                        const name = window.prompt("New type name:");
                                        if (!name?.trim()) return;
                                        const slug = name.trim().toLowerCase().replace(/\s+/g, "-");
                                        try {
                                            const created = await createType({ name: name.trim(), slug });
                                            setForm((f) => ({ ...f, product_type: created.id }));
                                        } catch (err) {
                                            setSaveError(extractError(err));
                                        }
                                    }}
                                    className="px-3 border border-[#e8e5e0] text-[#888] hover:border-[#2d2d2d] hover:text-[#2d2d2d] transition-colors">
                                    <Plus size={14} strokeWidth={1.5} />
                                </button>
                            </div>
                        )}
                    </Field>

                    <div className="grid grid-cols-2 gap-5">
                        <Field label="PRICE (USD)" icon={DollarSign}>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[13px] text-[#aaa]">$</span>
                                <input type="number" value={form.price} onChange={set("price")}
                                    placeholder="0.00" readOnly={readonly} min={0}
                                    className={`${inputCls} pl-7`} />
                            </div>
                        </Field>
                        <Field label="STOCK QUANTITY" icon={Hash}>
                            <input type="number" value={form.stock} onChange={set("stock")}
                                placeholder="0" readOnly={readonly} min={0} className={inputCls} />
                        </Field>
                    </div>

                    <div className="grid grid-cols-2 gap-5">
                        <Field label="BRAND">
                            <input type="text" value={form.brand} onChange={set("brand")}
                                placeholder="e.g. Atelier" readOnly={readonly} className={inputCls} />
                        </Field>
                        <Field label="MATERIAL">
                            <input type="text" value={form.material} onChange={set("material")}
                                placeholder="e.g. 100% Cashmere" readOnly={readonly} className={inputCls} />
                        </Field>
                    </div>

                    <Field label="ORIGIN">
                        <input type="text" value={form.origin} onChange={set("origin")}
                            placeholder="e.g. Italy" readOnly={readonly} className={inputCls} />
                    </Field>

                    {/* Sizes */}
                    <div>
                        <p className="text-[9px] tracking-[0.2em] text-[#aaa] mb-3 font-medium">AVAILABLE SIZES</p>
                        <div className="flex flex-wrap gap-2">
                            {SIZES.map((size) => {
                                const active = form.sizes.includes(size);
                                return (
                                    <button key={size} type="button"
                                        onClick={() => !readonly && toggleSize(size)}
                                        disabled={readonly}
                                        className="w-10 h-10 text-[11px] font-medium border transition-all"
                                        style={{
                                            borderColor: active ? "#2d2d2d" : "#e8e5e0",
                                            backgroundColor: active ? "#2d2d2d" : "white",
                                            color: active ? "white" : "#888",
                                            cursor: readonly ? "default" : "pointer",
                                        }}>
                                        {size}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div style={{ borderTop: "1px solid #f0ede8" }} />

                    {/* Meta */}
                    {!isNew && (
                        <div className="grid grid-cols-2 gap-5">
                            <div>
                                <p className="text-[9px] tracking-[0.18em] text-[#aaa] mb-1">PRODUCT ID</p>
                                <p className="text-[12px] text-[#888] font-mono">#{id}</p>
                            </div>
                            <div>
                                <p className="text-[9px] tracking-[0.18em] text-[#aaa] mb-1">LAST UPDATED</p>
                                <p className="text-[12px] text-[#888]">
                                    {product?.updated_at
                                        ? new Date(product.updated_at).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
                                        : "—"}
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Bottom actions */}
                    {!readonly && (
                        <div className="flex items-center justify-end gap-3 pt-2">
                            <button onClick={handleCancel} disabled={saving}
                                className="px-6 py-2.5 border border-[#d0cdc7] text-[10px] tracking-[0.15em] text-[#5a5a5a] hover:border-[#3a3a3a] transition-colors disabled:opacity-50">
                                DISCARD
                            </button>
                            <button onClick={handleSave} disabled={saving}
                                className="px-6 py-2.5 text-[10px] tracking-[0.15em] text-white transition-all disabled:opacity-60"
                                style={{ backgroundColor: saved ? "#27ae60" : "#2d2d2d" }}>
                                {saving ? "SAVING…" : saved ? "SAVED ✓" : isNew ? "CREATE PRODUCT" : "SAVE CHANGES"}
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Delete modal */}
            {deleteOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: "rgba(0,0,0,0.35)" }}>
                    <div className="bg-white p-8 w-80" style={{ border: "1px solid #e8e5e0" }}>
                        <h3 className="text-[22px] font-medium text-[#2d2d2d] mb-2"
                            style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}>Delete Product?</h3>
                        <p className="text-[12px] text-[#888] mb-1 leading-relaxed font-medium text-[#3a3a3a]">{form.name}</p>
                        <p className="text-[12px] text-[#888] mb-6 leading-relaxed">
                            This action cannot be undone. The product will be permanently removed from inventory.
                        </p>
                        {deleteError && <p className="mb-4 text-[11px] text-red-500 bg-red-50 px-3 py-2">{deleteError}</p>}
                        <div className="flex gap-3">
                            <button onClick={() => { setDeleteOpen(false); setDeleteError(null); }} disabled={deleting}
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

export default AdminProductForm;