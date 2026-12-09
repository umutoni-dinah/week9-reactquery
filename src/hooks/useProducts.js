import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../api/product";
import { productKeys } from "../api/productKeys";

export function useProducts({ limit = 12, skip = 0 } = {}) {
  return useQuery({
    queryKey: productKeys.list({ limit, skip }),
    queryFn: ({ signal }) => fetchProducts({ limit, skip, signal }),
  });
}