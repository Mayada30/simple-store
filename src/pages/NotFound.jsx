import { Link } from "react-router";

const NotFound = () => {
  return (
    <section className="relative mx-auto max-w-3xl overflow-hidden px-6 py-24 text-center">
      <div className="blob left-1/2 top-10 h-64 w-64 -translate-x-1/2 bg-violet-400" />
      <div className="relative">
        <h1 className="gradient-text float text-9xl font-black leading-none sm:text-[11rem]">
          404
        </h1>
        <h2 className="text-heading mt-4 text-2xl font-bold">
          Lost in the purple haze
        </h2>
        <p className="mx-auto mb-8 mt-2 max-w-md">
          The page you are looking for does not exist or has moved.
        </p>
        <Link to="/" className="btn-primary">
          ← Back home
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
