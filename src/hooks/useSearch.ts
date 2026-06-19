import { products } from '@/data/products';
import { Product } from '@/types';

export function useSearch() {
  const search = (query: string): Product[] => {
    const lowercaseQuery = query.toLowerCase().trim();
    
    if (!lowercaseQuery) return [];
    
    return products.filter(product => 
      product.name.toLowerCase().includes(lowercaseQuery) ||
      product.description.toLowerCase().includes(lowercaseQuery) ||
      product.category.toLowerCase().includes(lowercaseQuery)
    ).slice(0, 6);
  };

  return { search };
}