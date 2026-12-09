import { useQueries } from "@tanstack/react-query";
import { fetchProduct } from "../api/product";

export const useProductsById = (ids = []) => {
  const queries = useQueries({
    queries: ids.map((id) => ({
      queryKey: ["products", "detail", id],
      queryFn: ({ signal }) => fetchProduct(id, { signal }),
      enabled: id != null,
    })),
  });

  const failedQuery = queries.find((query) => query.isError);
  const isPending = queries.some((query) => query.isPending);

  return {
    status: failedQuery ? "error" : isPending ? "loading" : "success",
    data: queries.map((query) => query.data).filter(Boolean),
    error: failedQuery?.error ?? null,
  };
};