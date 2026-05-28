import Link from "next/link";

export default async function UsersPage() {

  const res = await fetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  const users = await res.json();

  return (
    <main className="flex min-h-screen flex-col items-center bg-white px-6 pt-24 pb-12 dark:bg-slate-900">
      <div className="w-full max-w-xs text-center">
        
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Users Page
        </h1>

        
        <div className="mt-8 flex flex-col gap-2.5">
          {users.map((user: any) => (
            <Link
              key={user.id}
              href={`/users/${user.id}`}
              className="rounded-xl border border-slate-200 p-4 text-base font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800/50 block"
            >
              {user.name}
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}