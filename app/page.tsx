import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white p-6 text-center dark:bg-slate-900">
      <div className="w-full max-w-xs">
        
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Dashboard App 🚀
        </h1>

        
        <div className="mt-8 flex flex-col gap-3">
          <Link
            href="/users"
            className="rounded-xl border border-slate-200 p-4 text-base font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800/50"
          >
            Go to Users
          </Link>

          <Link
            href="/posts"
            className="rounded-xl border border-slate-200 p-4 text-base font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800/50"
          >
            Go to Posts
          </Link>
        </div>
      </div>
    </main>
  );
}