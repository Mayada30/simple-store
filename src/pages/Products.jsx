import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import ProductCard from "../components/ProductCard";
import ProductSkeleton from "../components/ProductSkeleton";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get("category") || "all";

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        if (!res.ok) throw new Error("Failed to fetch products");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        setError(err.message || err.name);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const categories = ["all", ...new Set(products.map((p) => p.category))];

  const visibleProducts =
    category === "all"
      ? products
      : products.filter((p) => p.category === category);

  const selectCategory = (value) => {
    if (value === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: value });
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-5 py-14">
      <div className="fade-up mb-10 text-center">
        <span className="badge">Our collection</span>
        <h1 className="text-heading mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Discover <span className="gradient-text">amazing</span> products
        </h1>
        <p className="mx-auto mt-3 max-w-xl">
          Pick a category to narrow things down, or explore everything.
        </p>
      </div>

      {error && (
        <p className="card mx-auto max-w-md p-6 text-center font-semibold text-red-500">
          Error: {error}
        </p>
      )}

      {loading && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <ProductSkeleton key={i} />
          ))}
        </div>
      )}

      {!loading && !error && (
        <>
          <div className="mb-10 flex flex-wrap justify-center gap-2.5">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => selectCategory(c)}
                className={c === category ? "pill pill-active" : "pill"}
              >
                {c}
              </button>
            ))}
          </div>

          {visibleProducts.length === 0 && (
            <p className="text-center">No products in this category.</p>
          )}

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </>
      )}
    </section>
  );
};

export default Products;
