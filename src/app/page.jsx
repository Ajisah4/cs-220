export const metadata = {
  title: "Portfolio - Home",
  description: "Home page of Ajith Ramachandran portfolio.",
};

export default function Home() {
  const articles = [1, 2, 3];

  return (
    <main className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-white">
      {/* Header */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-8">
        <nav className="flex gap-8 rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-medium shadow-sm dark:border-gray-700 dark:bg-gray-900">
          <a href="/" className="text-teal-500">
            Home
          </a>
          <a href="/about" className="hover:text-teal-500">
            About
          </a>
          <a href="/projects" className="hover:text-teal-500">
            Projects
          </a>
          <a href="/uses" className="hover:text-teal-500">
            Uses
          </a>
        </nav>

        <button className="rounded-full border border-gray-200 p-3 shadow-sm dark:border-gray-700">☀️</button>
      </header>

      {/* Intro */}
      <section className="mx-auto max-w-6xl px-6 py-10">
        <img src="/profile.jpg" alt="Ajith Ramachandran" className="mb-8 h-16 w-16 rounded-full object-cover" />

        <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          Software engineer, father, and believer
        </h1>

        <p className="mt-6 max-w-3xl text-base leading-7 text-gray-600 dark:text-gray-400">
          Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi Lorem ipsum dolor sit amet consectetur
          adipiscing elit Ut et massa mi Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi Lorem
          ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi..
        </p>

        <div className="mt-6 flex gap-5 text-gray-500 dark:text-gray-400">
          <span className="text-xl">in</span>
          <span className="text-xl">𝕏</span>
          <span className="text-xl">⌘</span>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-12 lg:grid-cols-[1.5fr_1fr]">
        {/* Articles */}
        <div className="space-y-12">
          {articles.map((article) => (
            <article key={article} className="group border-l border-gray-200 pl-6 dark:border-gray-700">
              <p className="text-sm text-gray-500 dark:text-gray-400">December 25, 2023</p>

              <h2 className="mt-3 text-xl font-semibold">Lorem ipsum dolor sit amet</h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-400">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna.
                Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices mauris. Maecenas vitae
                mattis tellus. Nullam quis imperdiet augue...
              </p>

              <a href="#" className="mt-4 inline-block text-sm font-semibold text-teal-500">
                Read article →
              </a>
            </article>
          ))}
        </div>

        {/* Sidebar */}
        <aside className="space-y-8">
          {/* Newsletter */}
          <div className="rounded-2xl border border-gray-200 p-6 shadow-sm dark:border-gray-700">
            <h3 className="text-lg font-semibold">Stay up to date</h3>

            <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400">
              Get notified when I publish something new, and unsubscribe at any time.
            </p>

            <div className="mt-5 flex gap-3">
              <input
                type="email"
                placeholder="Email address"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 outline-none dark:border-gray-700 dark:bg-gray-900 dark:text-white"
              />

              <button className="rounded-md bg-gray-900 px-4 py-2 text-sm font-semibold text-white dark:bg-white dark:text-gray-900">
                Join
              </button>
            </div>
          </div>

          {/* Work */}
          <div className="rounded-2xl border border-gray-200 p-6 shadow-sm dark:border-gray-700">
            <h3 className="text-lg font-semibold">Work</h3>

            <div className="mt-6 space-y-5">
              {[
                ["Slack", "2016 - Present"],
                ["Spotify", "2014 - 2015"],
                ["Audible", "2012 - 2013"],
                ["Microsoft", "2010 - 2011"],
              ].map(([company, year]) => (
                <div key={company} className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-gray-200 dark:bg-gray-700"></div>

                  <div className="flex-1">
                    <p className="text-sm font-medium">{company}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Software Engineer</p>
                  </div>

                  <p className="text-xs text-gray-500 dark:text-gray-400">{year}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="rounded-2xl border border-gray-200 p-6 shadow-sm dark:border-gray-700">
            <h3 className="text-lg font-semibold">Skills</h3>

            <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi.
            </p>

            <div className="mt-6 space-y-4">
              {[
                ["HTML", "90%"],
                ["CSS", "80%"],
                ["JavaScript", "70%"],
              ].map(([skill, width]) => (
                <div key={skill}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span>{skill}</span>
                    <span>{width}</span>
                  </div>

                  <div className="h-2 rounded-full bg-gray-200 dark:bg-gray-700">
                    <div className="h-2 rounded-full bg-teal-500" style={{ width }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>

      {/* Footer */}
      <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-gray-200 px-6 py-10 text-sm text-gray-500 dark:border-gray-700 sm:flex-row">
        <nav className="flex gap-6">
          <a href="/" className="hover:text-teal-500">
            Home
          </a>
          <a href="/about" className="hover:text-teal-500">
            About
          </a>
          <a href="/projects" className="hover:text-teal-500">
            Projects
          </a>
          <a href="/uses" className="hover:text-teal-500">
            Uses
          </a>
        </nav>

        <p>© 2024 Ajith Ramachandran. All rights reserved.</p>
      </footer>
    </main>
  );
}
