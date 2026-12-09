import { useQuery } from "@tanstack/react-query";
import LoadingPage from "../pages/LoadingPage";
import { fetchProduct, fetchProducts } from "../api/product";
import ErrorPage from "../pages/ErrorPage";
import { RefreshCcw } from "lucide-react";
import PageDetails from "../components/PageDetails";

export default function ProductQuerryId({ id }) {
  const {
    data: product,
    error,
    isPending,
    isError,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["products", "detail", id],
    queryFn: ({ signal }) => fetchProduct(id, { signal }),
  });

  const {
    data: relatedProducts = [],
    isPending: isRelatedPending,
  } = useQuery({
    queryKey: ["products", "category", product?.category],
    queryFn: ({ signal }) =>
      fetchProducts({
        category: product.category,
        limit: 12,
        signal,
      }),
    enabled: Boolean(product?.category),
    select: (data) =>
      data.products.filter((item) => item.id !== product.id),
  });

  if (isPending) {
    return (
      <LoadingPage layout="details" title="Loading Products">
        Please wait while we are loading the product.
      </LoadingPage>
    );
  }

  if (isError) return <ErrorPage error={error} refetch={refetch} />;

  return (
    <>
      {isFetching && <RefreshCcw />}
      <PageDetails
        product={product}
        relatedProducts={relatedProducts}
        isRelatedPending={isRelatedPending}
      />
    </>
  );
}