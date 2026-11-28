import { Link } from "react-router";

const features = [
  {
    title: "Fast delivery",
    text: "Your order arrives at your door in just a few days.",
    path: "M3 7h11v9H3zM14 10h4l3 3v3h-7zM7 19a2 2 0 1 0 0-.01M17 19a2 2 0 1 0 0-.01",
  },
  {
    title: "Secure payments",
    text: "Every checkout is protected with modern encryption.",
    path: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4",
  },
  {
    title: "Easy returns",
    text: "Changed your mind? Send it back with no questions asked.",
    path: "M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5",
  },
];

const Home = () => {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="blob -left-24 top-10 h-72 w-72 bg-violet-400" />
        <div
          className="blob -right-16 top-44 h-80 w-80 bg-fuchsia-300"
          style={{ animationDelay: "-4s" }}
        />
        <div className="relative mx-auto max-w-4xl px-6 pb-24 pt-24 text-center">
          <span className="badge fade-up">New season · Free shipping</span>
          <h1
            className="text-heading fade-up mt-6 text-5xl font-extrabold leading-tight tracking-tight sm:text-7xl"
            style={{ animationDelay: "100ms" }}
          >
            Style that feels
            <br />
            <span className="gradient-text">purely purple</span>
          </h1>
          <p
            className="fade-up mx-auto mt-6 max-w-xl text-lg"
            style={{ animationDelay: "200ms" }}
          >
            Browse our curated collection and find something you will love.
            Simple, beautiful and delivered fast.
          </p>
          <div
            className="fade-up mt-10 flex flex-wrap justify-center gap-4"
            style={{ animationDelay: "300ms" }}
          >
            <Link to="/products" className="btn-primary">
              Shop now →
            </Link>
            <Link to="/about" className="btn-ghost">
              Learn more
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-6 px-6 sm:grid-cols-3">
        {features.map((f, i) => (
          <div
            key={f.title}
            className="card card-hover fade-up p-7 text-left"
            style={{ animationDelay: `${400 + i * 120}ms` }}
          >
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-500 text-white shadow-lg shadow-violet-500/30">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d={f.path} />
              </svg>
            </span>
            <h3 className="text-heading mt-5 text-lg font-bold">{f.title}</h3>
            <p className="mt-1 text-sm">{f.text}</p>
          </div>
        ))}
      </section>
    </>
  );
};

export default Home;
