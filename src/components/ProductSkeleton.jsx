const ProductSkeleton = () => {
  return (
    <div className="card overflow-hidden">
      <div className="shimmer h-48" />
      <div className="space-y-3 p-5">
        <div className="shimmer h-5 w-20 rounded-full" />
        <div className="shimmer h-5 w-full rounded-md" />
        <div className="shimmer h-5 w-2/3 rounded-md" />
        <div className="shimmer h-8 w-24 rounded-md" />
      </div>
    </div>
  );
};

export default ProductSkeleton;
