export default function Achievements() {
  return (
    <section id="achievements" className="py-20 bg-gray-50 dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-12">
          Achievements
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {/* LeetCode */}

          <div className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:-translate-y-2 hover:shadow-2xl transition duration-300">

            <img
              src="/Leetcode.png"
              alt="LeetCode Achievement"
              className="w-full h-48 object-cover"
            />

            <div className="p-6">
              <h3 className="font-semibold text-lg mb-2 text-gray-800 dark:text-white">
                LeetCode — Knight (2039)
              </h3>

              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Peak Rating: 2039
              </p>

              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                Global Rank 245 in Biweekly Contest 152 (top 0.8%)
              </p>

              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                Global Rank 1558 in Weekly Contest 441
              </p>
            </div>

          </div>

          {/* Codeforces */}

          <div className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:-translate-y-2 hover:shadow-2xl transition duration-300">

            <img
              src="/codeforces.png"
              alt="Codeforces Achievement"
              className="w-full h-48 object-cover"
            />

            <div className="p-6">
              <h3 className="font-semibold text-lg mb-2 text-gray-800 dark:text-white">
                Codeforces — Pupil (1282)
              </h3>

              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Peak Rating: 1282
              </p>

              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                Global Rank 2921 in Round 1020 (Div. 3) among 20,000+ participants
              </p>

              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                Global Rank 5305 (Div. 4) of 21,000+
              </p>
            </div>

          </div>

          {/* Smart India Hackathon 2025 */}

          <div className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:-translate-y-2 hover:shadow-2xl transition duration-300">

            <div className="h-48 bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-600 flex flex-col items-center justify-center text-white p-6">
              <span className="text-xs font-semibold uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full mb-3">
                National Finalist
              </span>
              <p className="text-2xl font-bold text-center">
                Smart India Hackathon 2025
              </p>
              <p className="text-sm text-indigo-100 mt-1">
                Software Edition Grand Finale
              </p>
            </div>

            <div className="p-6">
              <h3 className="font-semibold text-lg mb-2 text-gray-800 dark:text-white">
                Smart India Hackathon 2025
              </h3>

              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Selected for the Software Edition Grand Finale (Dec 2025)
              </p>
            </div>

          </div>

          {/* K3PC Contest */}

          <div className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:-translate-y-2 hover:shadow-2xl transition duration-300 group">

            <div className="relative h-48">

              <img
                src="/k3pc1.jpeg"
                alt="K3PC Contest"
                className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
              />

              <img
                src="/k3pc2.jpeg"
                alt="K3PC Contest Extra"
                className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />

            </div>

            <div className="p-6">
              <h3 className="font-semibold text-lg mb-2 text-gray-800 dark:text-white">
                K3PC Algorithmic Contest
              </h3>

              <p className="text-gray-600 dark:text-gray-400 text-sm">
                5th position in a regional contest (Oct 2025)
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}