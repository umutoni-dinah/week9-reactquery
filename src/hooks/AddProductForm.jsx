import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createProduct } from "../api/product";
import { productKeys } from "../api/productKeys.js";

export default function AddProductForm() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createProduct,
    onSuccess: (createdProduct) => {
      queryClient.setQueryData(
       productKeys.infinite({ category: "" })
        (oldData) => {
          if (!oldData?.pages?.length) return oldData;

          const [firstPage, ...otherPages] = oldData.pages;

          return {
            ...oldData,
            pages: [
              {
                ...firstPage,
                products: [createdProduct, ...firstPage.products],
                total: firstPage.total + 1,
              },
              ...otherPages,
            ],
          };
        }
      );
    },
  });

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const product = {
      title: formData.get("title"),
      price: Number(formData.get("price")),
      category: formData.get("category"),
    };

    mutation.mutate(product);
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto flex max-w-md flex-col gap-3 p-4">
      <label>
        Product title
        <input
          name="title"
          required
          className="mt-1 w-full rounded border p-2"
        />
      </label>

      <label>
        Price
        <input
          name="price"
          type="number"
          min="0"
          step="0.01"
          required
          className="mt-1 w-full rounded border p-2"
        />
      </label>

      <label>
        Category
        <input
          name="category"
          required
          className="mt-1 w-full rounded border p-2"
        />
      </label>

      <button
        type="submit"
        disabled={mutation.isPending}
        className="rounded bg-green-600 px-4 py-2 font-bold text-white disabled:opacity-50"
      >
        {mutation.isPending ? "Adding…" : "Add product"}
      </button>

      {mutation.isError && (
        <p role="alert" className="text-red-600">
          {mutation.error?.message || "Could not add the product."}
        </p>
      )}

      {mutation.isSuccess && (
        <p role="status" className="text-green-700">
          Added “{mutation.data.title}”.
        </p>
      )}
    </form>
  );
}