export default async function UserPage({
  params,
}: {
  params: { id: string };
}) {

  const res = await fetch(
    `https://jsonplaceholder.typicode.com/users/${params.id}`
  );

  const user = await res.json();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white p-6 text-center dark:bg-slate-900">
      <div className="w-full max-w-sm">
        
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          {user.name}
        </h1>

       
        <div className="mt-6 space-y-2 text-base text-slate-500 dark:text-slate-400">
          <p>
            <span className="font-medium text-slate-700 dark:text-slate-300">Email:</span> {user.email}
          </p>
          <p>
            <span className="font-medium text-slate-700 dark:text-slate-300">Phone:</span> {user.phone}
          </p>
          <p>
            <span className="font-medium text-slate-700 dark:text-slate-300">Website:</span> {user.website}
          </p>
          <p>
            <span className="font-medium text-slate-700 dark:text-slate-300">Company:</span> {user.company.name}
          </p>
        </div>
      </div>
    </main>
  );
}