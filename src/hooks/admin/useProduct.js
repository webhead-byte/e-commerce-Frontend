import { useState, useEffect, useCallback } from 'react';
import productService from '../../services/admin/productServices';
import { extractError } from '../../utils/errorhandler';

export const useProduct = (id) => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(!!id);
  const [error,   setError]   = useState(null);

  const fetch = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const res = await productService.getById(id);
      setProduct(res.data ?? res);
    } catch (err) {
      setError(extractError(err));
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { fetch(); }, [fetch]);

  return { product, loading, error, refetch: fetch };
};

// ── Product Types ─────────────────────────────────────────────────────────────
export const useProductTypes = () => {
  const [types,   setTypes]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    productService.getAllTypes()
      .then((res) => setTypes(res.data ?? res))
      .catch((err) => setError(extractError(err)))
      .finally(() => setLoading(false));
  }, []);

  const createType = async ({ name, slug }) => {
    const res     = await productService.createType({ name, slug });
    const newType = res.data ?? res;
    setTypes((prev) => [...prev, newType]);
    return newType;
  };

  return { types, loading, error, createType };
};