export default function CountryLoading() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-8">
      <div className="mb-10 h-10 w-28 animate-pulse rounded-lg bg-gray-200 dark:bg-gray-700" />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
        <div className="aspect-[3/2] w-full animate-pulse rounded-lg bg-gray-200 dark:bg-gray-700" />

        <div>
          <div className="mb-6 h-8 w-2/3 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-4 w-full animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
              ))}
            </div>
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-4 w-full animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
