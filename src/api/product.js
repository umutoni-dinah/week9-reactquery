import { api } from "./client";

export async function fetchProducts({
  limit = 12,
  skip = 0,
  category,
  signal,
} = {}) {
  const endpoint = category
    ? `/products/category/${encodeURIComponent(category)}`
    : "/products";

  const { data } = await api.get(endpoint, {
    params: { limit, skip },
    signal,
  });

  return data;
}

export async function fetchProduct(id, { signal } = {}) {
  const { data } = await api.get(`/products/${id}`, { signal });
  return data;
}

export async function fetchCategories({ signal } = {}) {
  const { data } = await api.get("/products/category-list", { signal });
  return data;
}

export async function createProduct(product) {
  const { data } = await api.post("/products/add", product);
  return data;
}