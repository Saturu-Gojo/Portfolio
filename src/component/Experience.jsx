export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-10">
          Experience
        </h2>

        <div className="space-y-6">

          {/* Hindalco Internship */}

          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md hover:-translate-y-1 hover:shadow-xl transition">
            <div className="flex flex-wrap justify-between items-start gap-2">
              <h3 className="font-semibold text-lg text-gray-800 dark:text-white">
                Intern — Hindalco Industries Limited
              </h3>
              <span className="text-sm text-gray-500">On-site</span>
            </div>

            <p className="text-sm text-indigo-600 dark:text-indigo-400 font-medium mt-1">
              Web Development Team <span className="text-gray-500 font-normal ml-2">| Jun 2025 – Aug 2025</span>
            </p>

            <ul className="text-gray-600 dark:text-gray-400 mt-3 list-disc list-outside ml-4 space-y-1 text-sm border-t border-gray-100 dark:border-slate-700 pt-3">
              <li>Developed an AI E-Commerce Shopping Agent using LLMs to provide personalised shopping assistance.</li>
              <li>Integrated tools with the LLM so the agent could act on shopping requests.</li>
            </ul>
          </div>

          {/* ATL Trainer and Mentor */}

          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md hover:-translate-y-1 hover:shadow-xl transition">
            <div className="flex flex-wrap justify-between items-start gap-2">
              <h3 className="font-semibold text-lg text-gray-800 dark:text-white">
                ATL Trainer and Mentor — JNV Sonebhadra
              </h3>
              <span className="text-sm text-gray-500">On-site</span>
            </div>

            <p className="text-sm text-indigo-600 dark:text-indigo-400 font-medium mt-1">
              Robotics, Competitive Programming & IoT <span className="text-gray-500 font-normal ml-2">| Nov 2024 – May 2025</span>
            </p>

            <ul className="text-gray-600 dark:text-gray-400 mt-3 list-disc list-outside ml-4 space-y-1 text-sm border-t border-gray-100 dark:border-slate-700 pt-3">
              <li>Mentored 50+ students in robotics, competitive-programming logic and IoT microcontroller integration, guiding their projects end to end.</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  )
}