export default async function PostsPage({
  searchParams,
}: {
  searchParams: { word?: string };
}) {

  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts"
  );

  const posts = await res.json();

  const filteredPosts = posts.filter((post: any) =>
    post.title
      .toLowerCase()
      .includes(searchParams.word?.toLowerCase() || "")
  );

  return (
    <main className="flex min-h-screen flex-col items-center bg-white px-6 pt-24 pb-12 dark:bg-slate-900">
      <div className="w-full max-w-xl text-center">
        
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Posts Page
        </h1>

        {searchParams.word && (
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Searching for: <span className="font-semibold text-indigo-600 dark:text-indigo-400">"{searchParams.word}"</span>
          </p>
        )}

        <div className="mt-10 flex flex-col gap-y-6 text-left">
          {filteredPosts.slice(0, 10).map((post: any) => (
            <div 
              key={post.id} 
              className="border-b border-slate-100 pb-6 last:border-0 dark:border-slate-800"
            >
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white first-letter:uppercase">
                {post.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400 first-letter:uppercase">
                {post.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}