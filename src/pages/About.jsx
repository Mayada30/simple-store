import { Link } from 'react-router'

const stack = ['React', 'Vite', 'React Router', 'Tailwind CSS']

const About = () => {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <Link to="/" className="font-semibold text-violet-600 hover:underline dark:text-violet-300">
        ← Back home
      </Link>
      <div className="card fade-up mt-6 p-8 text-left sm:p-12">
        <span className="badge">About us</span>
        <h1 className="text-heading mt-4 text-4xl font-extrabold tracking-tight">
          A small store with a <span className="gradient-text">big heart</span>
        </h1>
        <p className="mt-4">
          This little shop is built to be fast, friendly and easy on the eyes.
          Products are loaded live from a public API and filtered right in the
          URL, so every view is shareable.
        </p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          {stack.map((s) => (
            <span
              key={s}
              className="rounded-full bg-violet-100 px-4 py-1 text-sm font-semibold text-violet-700 dark:bg-violet-500/20 dark:text-violet-300"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
