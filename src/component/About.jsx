const About = () => {
  return (
    <section
      id="about"
      className="max-w-5xl mx-auto py-20 px-6
      bg-gray-50 dark:bg-slate-900"
    >
      <h2 className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-6">
        About Me
      </h2>

      <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed max-w-3xl">
        <p>
          I’m a Computer Science student at IET Lucknow, graduating in 2027.
          Competitive programming taught me to look for edge cases. In my backend
          projects, that means asking what happens when a transfer is retried
          or two requests reach a rate limiter at the same time.
        </p>
        <p>
          During my internship at Hindalco, I connected a language model to shopping
          tools. In a separate project, I built a FastAPI service that estimates
          return risk and explains which factors influenced each prediction.
        </p>
      </div>
    </section>
  )
}

export default About