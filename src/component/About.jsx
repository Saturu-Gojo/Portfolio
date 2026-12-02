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
          Software engineer and competitive programmer (LeetCode Knight, peak rating 2039)
          with strong DSA fundamentals and hands-on experience building transaction-safe
          backend systems and ML-powered applications. Built REST APIs with double-entry
          ledgers, idempotency and concurrency control, plus leakage-aware ML pipelines
          with explainability.
        </p>
        <p>
          Currently pursuing a B.Tech. in Computer Science and Engineering at the
          Institute of Engineering and Technology, Lucknow (CGPA: 8.1/10), and selected
          for the Smart India Hackathon 2025 Software Edition Grand Finale.
        </p>
      </div>
    </section>
  )
}

export default About