// hooks/useProducts.js
// Fetches the paginated product list.
// Usage:
//   const { products, total, loading, error, refetch } = useProducts({ search, page, limit });

import { useState, useEffect, useCallback } from 'react';
import productService from '../../services/admin/productServices';
import { extractError } from '../../utils/errorhandler';


export const useProducts = ({ category_id, search, page = 1, limit = 20 } = {}) => {
  const [products, setProducts] = useState([]);
  const [total,    setTotal]    = useState(0);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await productService.getAll({ category_id, search, page, limit });
      // Backend shape: { success, data: { products, total } }  OR  { success, data: [] }
      const data = res.data;
      if (Array.isArray(data)) {
        setProducts(data);
        setTotal(data.length);
      } else {
        setProducts(data.products ?? data ?? []);
        setTotal(data.total ?? data.products?.length ?? 0);
      }
    } catch (err) {
      setError(extractError(err));
    } finally {
      setLoading(false);
    }
  }, [category_id, search, page, limit]);

  useEffect(() => { fetch(); }, [fetch]);

  return { products, total, loading, error, refetch: fetch };
};