import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";

const BackButton = ({ onClick }) => (
  <button onClick={onClick} className="btn-ghost cursor-pointer !px-5 !py-2">
    ← Back
  </button>
);

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [result, setResult] = useState({ id: null, product: null, error: null });

  useEffect(() => {
    let ignore = false;

    async function fetchProduct() {
      try {
        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!res.ok) throw new Error(`Product #${id} not found`);
        const data = await res.json().catch(() => null);
        if (!data) throw new Error(`Product #${id} not found`);
        if (!ignore) setResult({ id, product: data, error: null });
      } catch (err) {
        if (!ignore) {
          setResult({ id, product: null, error: err.message || err.name });
        }
      }
    }

    fetchProduct();

    return () => {
      ignore = true;
    };
  }, [id]);

  const loading = result.id !== id;
  const { product, error } = result;

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-5 py-14">
        <div className="card grid gap-8 p-8 sm:grid-cols-2">
          <div className="shimmer h-80 rounded-2xl" />
          <div className="space-y-4">
            <div className="shimmer h-6 w-24 rounded-full" />
            <div className="shimmer h-8 w-full rounded-md" />
            <div className="shimmer h-8 w-1/3 rounded-md" />
            <div className="shimmer h-28 w-full rounded-md" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-md px-5 py-20 text-center">
        <p className="card mb-6 p-6 font-semibold text-red-500">
          Error: {error}
        </p>
        <BackButton onClick={() => navigate(-1)} />
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-5xl px-5 py-14 text-left">
      <BackButton onClick={() => navigate(-1)} />

      <div className="card fade-up mt-8 grid gap-10 p-6 sm:grid-cols-2 sm:p-10">
        <div className="grid place-items-center rounded-3xl bg-gradient-to-br from-violet-100 via-white to-fuchsia-100 p-8 dark:from-violet-950/60 dark:via-transparent dark:to-fuchsia-950/40">
          <img
            src={product.image}
            alt={product.title}
            className="float h-72 w-full object-contain drop-shadow-2xl"
          />
        </div>
        <div className="flex flex-col justify-center">
          <Link
            to={`/products?category=${encodeURIComponent(product.category)}`}
            className="w-fit rounded-full bg-violet-100 px-3.5 py-1 text-xs font-semibold capitalize text-violet-700 transition hover:bg-violet-200 dark:bg-violet-500/20 dark:text-violet-300"
          >
            {product.category}
          </Link>
          <h1 className="text-heading mt-4 text-2xl font-extrabold leading-snug sm:text-3xl">
            {product.title}
          </h1>
          <p className="gradient-text mt-4 text-4xl font-extrabold">
            ${product.price}
          </p>
          {product.rating && (
            <p className="mt-3 text-sm font-semibold text-amber-500">
              ★ {product.rating.rate}
              <span className="ml-2 font-normal text-slate-400">
                ({product.rating.count} reviews)
              </span>
            </p>
          )}
          <p className="mt-5">{product.description}</p>
        </div>
      </div>
    </article>
  );
};

export default ProductDetails;
