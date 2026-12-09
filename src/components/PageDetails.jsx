import { Link } from "react-router-dom";

export default function PageDetails({
  product,
  relatedProducts = [],
  isRelatedPending,
}) {
  const data = product || {};

  return (
    <div className="w-full p-4">
      <section className="mx-auto min-h-screen max-w-4xl">
        <div className="flex flex-col gap-2 p-4">
          <h1 className="flex justify-center text-2xl font-bold">
            {data.title}
          </h1>

          {data.images?.length > 0 && (
            <div className="flex justify-center">
              <img
                src={data.images[0]}
                alt={data.title}
                className="h-full w-full rounded-md object-cover"
              />
            </div>
          )}

          <p className="text-center text-gray-500">{data.description}</p>

          <div className="mt-2 flex items-center justify-between">
            <p className="rounded-md border-2 border-gray-50 p-2 font-semibold">
              {data.category}
            </p>
            <p className="text-lg font-semibold">
              <span>Price: ${data.price}</span>
              <span className="ml-2 font-bold text-green-500">
                {data.discountPercentage}% off
              </span>
            </p>
          </div>

          <div className="mt-2 flex items-center justify-between">
            <p className="text-gray-500">Rating: {data.rating}</p>
            <p className="text-gray-500">{data.stock} in stock</p>
          </div>

          {data.tags?.length > 0 && (
            <div className="mt-2 flex gap-4">
              <h3 className="font-semibold">Tags:</h3>
              <ul className="flex gap-5">
                {data.tags.map((tag) => (
                  <li key={tag} className="rounded bg-gray-200 px-2 py-1">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <button
            onClick={() => window.history.back()}
            className="mt-4 cursor-pointer rounded bg-green-500 px-4 py-2 font-bold text-white hover:bg-green-600"
          >
            Return to Products
          </button>
        </div>

        <section className="mt-10">
          <h2 className="mb-4 text-xl font-bold">
            More from {data.category}
          </h2>

          {isRelatedPending ? (
            <p>Loading related products…</p>
          ) : relatedProducts.length > 0 ? (
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {relatedProducts.map((item) => (
                <li
                  key={item.id}
                  className="rounded-md bg-gray-100 p-4 shadow-md"
                >
                  <Link
                    to={`/products/${item.id}`}
                    className="font-bold hover:text-green-500"
                  >
                    <img
                      src={item.thumbnail || item.images?.[0]}
                      alt={item.title}
                      className="mb-2 h-40 w-full rounded-md object-cover"
                    />
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p>No other products in this category.</p>
          )}
        </section>
      </section>
    </div>
  );
}