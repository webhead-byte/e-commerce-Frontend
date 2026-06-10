// hooks/useProducts.js
// Fetches paginated products by type (public pages).
// Usage:
//   const { products, loading, error, total, totalPages } = useProducts({ product_type, search, page, limit });

import { useState, useEffect, useCallback } from 'react';
import productService from '../services/admin/productServices';
import { extractError } from '../utils/errorHandler';

const useProducts = ({ product_type, search = '', page = 1, limit = 20 } = {}) => {
  const [products,   setProducts]   = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState(null);
  const [total,      setTotal]      = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await productService.getProductsPaginated({ product_type, search, page, limit });
      setProducts(res.data   ?? []);
      setTotal(res.total     ?? 0);
      setTotalPages(res.totalPages ?? 0);
    } catch (err) {
      setError(extractError(err));
    } finally {
      setLoading(false);
    }
  }, [product_type, search, page, limit]);

  useEffect(() => { fetch(); }, [fetch]);

  return { products, loading, error, total, totalPages, refetch: fetch };
};

export default useProducts;