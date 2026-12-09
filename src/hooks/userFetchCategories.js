import { useQuery } from "@tanstack/react-query";
import { fetchCategories } from "../api/product";

export function useFetchCategories() {
  const query = useQuery({
    queryKey: ["categories"],
    queryFn: ({ signal }) => fetchCategories({ signal }),
  });

  return {
    ...query,
    status: query.isPending ? "loading" : query.status,
  };
}