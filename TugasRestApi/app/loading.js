export default function Loading() {
  return (
    <main className="min-h-screen bg-[#FFF9F5] p-4 text-[#514B55] sm:p-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="animate-pulse text-3xl font-bold text-[#9272B8]">CINE LIST.</h1>
        <div className="mt-12 h-10 w-72 animate-pulse rounded-lg bg-[#E9DDF8]" />
        <div className="mt-4 h-5 w-96 max-w-full animate-pulse rounded bg-[#F8DFE7]" />
        <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
            <div key={item} className="animate-pulse overflow-hidden rounded-xl border border-[#EEE5EB] bg-white shadow-sm">
              <div className="aspect-[2/3] bg-[#DFECF8]" />
              <div className="space-y-3 p-4">
                <div className="h-4 rounded bg-[#E9DDF8]" />
                <div className="h-3 w-2/3 rounded bg-[#F8DFE7]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}