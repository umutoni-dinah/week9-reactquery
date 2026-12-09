export const productKeys = {
  all: ["products"],
  lists: () => [...productKeys.all, "list"],
  list: (filters) => [...productKeys.lists(), filters],
  infinite: (filters) => [...productKeys.all, "infinite", filters],
  detail: (id) => [...productKeys.all, "detail", id],
  category: (name) => [...productKeys.all, "category", name],
};

export const categoryKeys = {
  all: ["categories"],
};