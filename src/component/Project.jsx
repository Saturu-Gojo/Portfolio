const Projects = () => {
  const projects = [
    {
      "title": "Bank Transaction System",
      "date": "Jun 2026",
      "bullets": [
        "Recorded both sides of each transfer in an append-only ledger. MongoDB transactions and version checks protect concurrent balance updates.",
        "Used idempotency keys to prevent duplicate transfers on retries and BullMQ to send email asynchronously. Tested the API with Jest."
      ],
      "tech": "Node.js, Express.js, MongoDB, Redis, BullMQ, Docker, JWT",
      "github": "https://github.com/PrashasthSingh/Backend-Ledger",
      "live": "https://backend-ledger-8538.onrender.com/"
    },
    {
      "title": "Concurrent Rate Limiter",
      "bullets": [
        "Implemented sliding window and token bucket limits in Java. Per-client locks let unrelated clients proceed independently.",
        "In a concurrency stress test, 84 of 100 runs failed without synchronization. All 100 passed with per-client locking."
      ],
      "tech": "Java, ConcurrentHashMap, ExecutorService, CountDownLatch",
      "github": "https://github.com/PrashasthSingh/Rate-Limiter"
    },
    {
      "title": "AI Risk Manager – Return Risk Scorer",
      "date": "May 2026",
      "bullets": [
        "Compared four models on 200,000 orders, splitting data by time so future orders could not influence earlier predictions.",
        "Served return-risk scores and SHAP explanations through FastAPI. LightGBM achieved a held-out ROC-AUC of 0.5925."
      ],
      "tech": "Python, Scikit-Learn, XGBoost, LightGBM, SHAP, FastAPI",
      "github": "https://github.com/PrashasthSingh/AI-Risk-Manager---Return-Risk-Scorer",
      "live": "https://ai-risk-manager-return-risk-scorer.onrender.com/"
    },
    {
      "title": "AI Shopping Agent",
      "bullets": [
        "Connected a language model to shopping tools for catalog searches and order preparation.",
        "Separated intent parsing from policy checks and order drafting so each step could be inspected independently."
      ],
      "tech": "JavaScript, React, LLM tool calling, Razorpay test mode",
      "github": "https://github.com/PrashasthSingh/AI-E-Commerce-Shopping-Agent"
    },
    {
      "title": "Agro-Hedging & Price Prediction Platform",
      "date": "May 2026",
      "bullets": [
        "Modelled mandi prices using trade data and seasonal weather patterns.",
        "Used Ethereum smart contracts to record agreements between farmers and buyers."
      ],
      "tech": "Python (Scikit-Learn/Pandas), Solidity, Ethereum, React, Node.js, MongoDB",
      "github": "https://github.com/PrashasthSingh/Hedging-Platform-Backend",
      "live": null
    },
    {
      "title": "Mood-Music-AI",
      "date": "Apr 2026",
      "bullets": [
        "Used face-api.js to classify facial expressions in the browser.",
        "Built a Node.js endpoint that uses Gemini to recommend music based on the detected expression."
      ],
      "tech": "React.js, Node.js, Gemini AI, Tailwind CSS, face-api.js",
      "github": "https://github.com/PrashasthSingh/mood-music-ai",
      "live": "https://mood-music-ai-3k2g.vercel.app/"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-10">
          Selected projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md hover:-translate-y-2 hover:shadow-xl transition duration-300 flex flex-col"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
                  {project.title}
                </h3>
                {project.date && <span className="text-sm text-gray-500 shrink-0 ml-2">{project.date}</span>}
              </div>

              <ul className="text-gray-600 dark:text-gray-400 mt-2 list-disc list-outside ml-4 space-y-1 text-sm flex-1">
                {project.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>

              <p className="mt-4 text-sm font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-slate-700/50 p-2 rounded">
                <strong>Tech Stack:</strong> {project.tech}
              </p>

              <div className="flex flex-wrap gap-4 mt-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-600 dark:text-indigo-400 hover:underline font-medium text-sm"
                >
                  View code →
                </a>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-600 dark:text-emerald-400 hover:underline font-medium text-sm"
                  >
                    Live Demo →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;