import { Link } from "react-router";

const ProductCard = ({ product, index = 0 }) => {
  return (
    <article
      className="card card-hover fade-up group flex flex-col overflow-hidden text-left"
      style={{ animationDelay: `${Math.min(index, 12) * 60}ms` }}
    >
      <Link
        to={`/products/${product.id}`}
        className="block bg-gradient-to-br from-violet-50 via-white to-fuchsia-50 p-7 dark:from-violet-950/50 dark:via-transparent dark:to-fuchsia-950/30"
      >
        <img
          src={product.image}
          alt={product.title}
          className="h-48 w-full object-contain transition duration-500 group-hover:scale-110 group-hover:-rotate-2"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <span className="w-fit rounded-full bg-violet-100 px-3 py-0.5 text-xs font-semibold capitalize text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">
          {product.category}
        </span>
        <h3 className="text-heading mt-3 line-clamp-2 flex-1 font-bold leading-snug">
          {product.title}
        </h3>
        <div className="mt-4 flex items-center justify-between">
          <span className="gradient-text text-2xl font-extrabold">
            ${product.price}
          </span>
          {product.rating && (
            <span className="text-sm font-semibold text-amber-500">
              ★ {product.rating.rate}
            </span>
          )}
        </div>
        <Link
          to={`/products/${product.id}`}
          className="mt-4 inline-flex items-center gap-1.5 font-semibold text-violet-600 dark:text-violet-300"
        >
          View details
          <span className="transition-transform duration-300 group-hover:translate-x-1.5">
            →
          </span>
        </Link>
      </div>
    </article>
  );
};

export default ProductCard;
