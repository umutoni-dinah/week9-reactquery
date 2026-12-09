import { useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchProducts } from "../api/product";
import { useFetchCategories } from "../hooks/userFetchCategories";
import InfiniteScroll from "./InfiniteScroll";
import LoadingPage from "../pages/LoadingPage";
import ErrorPage from "../pages/ErrorPage";
import { productKeys } from "../api/productKeys.js";

export function ProductFeed() {
  const [category, setCategory] = useState("");
  const { data: categories } = useFetchCategories();

  const {
    data,
    isPending,
    isError,
    error,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    isFetchNextPageError,
  } = useInfiniteQuery({
   queryKey: productKeys.infinite({ category }),
    queryFn: ({ pageParam, signal }) =>
      fetchProducts({
        limit: 12,
        skip: pageParam,
        category: category || undefined,
        signal,
      }),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => {
      const next = lastPage.skip + lastPage.products.length;
      return lastPage.products.length && next < lastPage.total
        ? next
        : undefined;
    },
  });

  const categoryFilter = (
    <label className="flex items-center gap-2">
      <span>Category</span>
      <select
        value={category}
        onChange={(event) => setCategory(event.target.value)}
        className="rounded-md border border-gray-300 bg-white px-3 py-2"
      >
        <option value="">All categories</option>
        {categories?.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </label>
  );

  if (isPending) {
    return (
      <>
        <div className="p-4">{categoryFilter}</div>
        <LoadingPage layout="products" title="Loading Products">
          Please wait while we are loading the products.
        </LoadingPage>
      </>
    );
  }

  if (!data) {
    return (
      <>
        <div className="p-4">{categoryFilter}</div>
        <ErrorPage error={error} refresh={refetch} />
      </>
    );
  }

  return (
    <>
      <div className="p-4">{categoryFilter}</div>
      <InfiniteScroll
        products={data.pages.flatMap((page) => page.products)}
        hasNextPage={hasNextPage}
        fetchNextPage={fetchNextPage}
        isFetching={isFetching}
        isFetchingNextPage={isFetchingNextPage}
        isFetchNextPageError={isFetchNextPageError}
      />
    </>
  );
}