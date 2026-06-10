// services/productService.js
// Mirrors the backend ProductModel exactly:
//   GET    /api/products              → findAll  (paginated, filterable)
//   GET    /api/products/:id          → findById (includes images + sizes)
//   POST   /api/products              → create
//   PUT    /api/products/:id          → update
//   DELETE /api/products/:id          → softDelete
//   POST   /api/products/:id/images   → addImages
//   DELETE /api/products/:id/images   → deleteImages

import apiClient from '../../utils/apiClient';

const productService = {

  // ── List ─────────────────────────────────────────────────────────────────
  // params: { category_id?, search?, page?, limit? }
  async getAll(params = {}) {
    const query = new URLSearchParams();
    if (params.category_id) query.set('category_id', params.category_id);
    if (params.search)      query.set('search',      params.search);
    if (params.page)        query.set('page',        params.page);
    if (params.limit)       query.set('limit',       params.limit);

    const qs = query.toString();
    return apiClient.get(`/products${qs ? `?${qs}` : ''}`);
  },

  // ── Single ────────────────────────────────────────────────────────────────
  async getById(id) {
    return apiClient.get(`/products/${id}`);
  },

  // ── Create ────────────────────────────────────────────────────────────────
  // body: { name, description?, price, brand?, category_id, stock, material?, origin?, images?, sizes? }
  async create(body) {
    return apiClient.post('/products', body);
  },

  // ── Update ────────────────────────────────────────────────────────────────
  // body: any subset of product fields
  async update(id, body) {
    return apiClient.put(`/products/${id}`, body);
  },

  // ── Delete (soft) ─────────────────────────────────────────────────────────
  async remove(id) {
    return apiClient.delete(`/products/${id}`);
  },

  // ── Images ────────────────────────────────────────────────────────────────
  // images: [{ image_url: string, is_primary: boolean }]
  async addImages(id, images) {
    return apiClient.post(`/products/${id}/images`, { images });
  },

  async deleteImages(id) {
    return apiClient.delete(`/products/${id}/images`);
  },

  // ── Sizes ────────────────────────────────────────────────────────────────
  // sizes: string[]  e.g. ["XS","S","M","L","XL"]
  async addSizes(id, sizes) {
    return apiClient.post(`/products/${id}/sizes`, { sizes });
  },

  async deleteSizes(id) {
    return apiClient.delete(`/products/${id}/sizes`);
  },

  // ── Product Types ─────────────────────────────────────────────────────────
  async getAllTypes() {
    return apiClient.get('/products/types');
  },

  async createType({ name, slug }) {
    return apiClient.post('/products/types', { name, slug });
  },

  async getProductsPaginated({ product_type, category_id, search, page, limit } = {}) {
    const query = new URLSearchParams();
    if (product_type) query.set('product_type', product_type);
    if (category_id)  query.set('category_id',  category_id);
    if (search)       query.set('search',        search);
    if (page)         query.set('page',          page);
    if (limit)        query.set('limit',         limit);

    const qs = query.toString();
    return apiClient.get(`/products/paginated${qs ? `?${qs}` : ''}`);
},
};

export default productService;