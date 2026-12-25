export default function Hero() {
  return (
    <section className="min-h-[80vh] pt-28 pb-14 flex items-center
      bg-gradient-to-br
      from-gray-100 via-white to-gray-200
      dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT SIDE — TEXT */}

        <div>

          <h2 className="text-indigo-600 dark:text-indigo-400 text-lg mb-2">
            Hello, I'm
          </h2>

          <h1 className="text-5xl md:text-6xl font-bold mb-4
            text-gray-900 dark:text-white">
            Prashasth Singh
          </h1>

          <h3 className="text-2xl text-gray-700 dark:text-gray-400 mb-6">
            Backend Software Engineer
          </h3>

          <p className="text-gray-600 dark:text-gray-400 mb-8">
            I build APIs that handle concurrent requests and safe retries. I also compete in programming contests and build AI tools for e-commerce.
          </p>

          <p className="text-sm font-medium text-indigo-700 dark:text-indigo-300 mb-6">
            LeetCode Knight · Peak 2039 · Global rank 245 in Biweekly 152
            <br />
            SIH 2025 Grand Finalist · IET Lucknow · Class of 2027
          </p>

          <div className="flex gap-4 flex-wrap">

            <a
              href="#projects"
              className="bg-indigo-700 hover:bg-indigo-800 text-white px-6 py-3 rounded-lg transition"
            >
              View Projects
            </a>

            <a
              href="https://www.linkedin.com/in/prashasth-singh-059610358/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg transition"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/PrashasthSingh"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-3 rounded-lg transition"
            >
              GitHub
            </a>

            <a
              href="/resume2.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-indigo-700 hover:bg-indigo-800 text-white px-6 py-3 rounded-lg transition"
            >
              Resume
            </a>

          </div>

        </div>

        {/* RIGHT SIDE — IMAGE */}

        <div className="flex justify-center">

          <div className="relative">

            <div className="absolute inset-0 bg-indigo-500 blur-3xl opacity-30 rounded-full"></div>

            <img
              src="/prashasthphoto2.jpeg"
              alt="Prashasth Singh"
              className="relative w-72 h-72 object-cover rounded-full border-4 border-indigo-500 shadow-xl"
            />

          </div>

        </div>

      </div>

    </section>
  )
}