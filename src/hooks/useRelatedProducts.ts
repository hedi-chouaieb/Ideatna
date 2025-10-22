import { fetchRelatedProducts } from '@/lib/productsService';
import type { ProductsDetailRelatedProduct } from '@/lib/types';
import { useEffect, useState } from 'react';

export function useRelatedProducts(id: string | number | undefined) {
  const [relatedProducts, setRelatedProducts] = useState<ProductsDetailRelatedProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      setRelatedProducts([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    fetchRelatedProducts(id)
      .then((data) => {
        setRelatedProducts(data || []);
      })
      .finally(() => setLoading(false));
  }, [id]);

  return { relatedProducts, loading };
}
