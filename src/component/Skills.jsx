const Skills = () => {
  const skillCategories = [
    {
      category: "Languages",
      items: ["C/C++", "Java", "JavaScript", "Python", "SQL"],
    },
    {
      category: "Backend",
      items: [
        "Node.js",
        "Express.js",
        "FastAPI",
        "REST APIs",
        "JWT/RBAC",
        "MongoDB",
        "Redis",
        "BullMQ",
        "Docker",
        "Jest",
      ],
    },
    {
      category: "Applied AI",
      items: [
        "Scikit-Learn",
        "XGBoost",
        "LightGBM",
        "SHAP",
        "LangChain",
        "LangGraph",
        "RAG",
        "Generative AI",
      ],
    },
    {
      category: "Frontend & Tools",
      items: ["React.js", "Tailwind CSS", "Git", "GitHub"],
    },
    {
      category: "Core CS",
      items: [
        "Data Structures & Algorithms",
        "Operating Systems",
        "Computer Networks",
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-10">
          Technical Skills
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          {skillCategories.map(({ category, items }) => (
            <div
              key={category}
              className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md"
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                {category}
              </h3>

              <div className="flex flex-wrap gap-3">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg text-sm font-medium
                    bg-indigo-100 text-indigo-700
                    dark:bg-indigo-500/20 dark:text-indigo-300
                    hover:-translate-y-0.5 hover:shadow-md transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Skills;