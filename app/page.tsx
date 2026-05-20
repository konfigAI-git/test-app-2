export default function WelcomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800">
      <main className="flex flex-1 w-full max-w-4xl flex-col items-center justify-center px-6 py-12 text-center">
        <div className="mb-8 animate-fade-in-up">
          <h1 className="text-5xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-7xl">
            Welcome to Our Platform
          </h1>
        </div>
        <p className="max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
          We&apos;re excited to have you here. Start building amazing experiences with
          our modern web application framework.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="#features"
            className="inline-flex items-center justify-center rounded-full bg-indigo-600 px-8 py-3 text-base font-medium text-white hover:bg-indigo-700 transition-colors duration-200"
          >
            Get Started
          </a>
          <a
            href="#learn-more"
            className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-base font-medium text-slate-900 ring-1 ring-slate-900/10 hover:bg-slate-50 transition-colors duration-200 dark:bg-slate-800 dark:text-white dark:ring-white/10 dark:hover:bg-slate-700"
          >
            Learn More
          </a>
        </div>
      </main>
    </div>
  );
}
