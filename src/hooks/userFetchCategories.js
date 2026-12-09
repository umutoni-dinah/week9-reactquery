import { useQuery } from "@tanstack/react-query";
import { fetchCategories } from "../api/product";
import { categoryKeys } from "../api/productKeys.js";

export function useFetchCategories() {
  const query = useQuery({
    queryKey: categoryKeys.all,
    queryFn: ({ signal }) => fetchCategories({ signal }),
  });

  return {
    ...query,
    status: query.isPending ? "loading" : query.status,
  };
}
