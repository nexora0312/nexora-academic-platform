export default function StudentLoading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading student dashboard"
      className="min-h-screen bg-[#fff9f7] px-4 py-8 sm:px-7 lg:px-10"
    >
      <div className="mx-auto max-w-[1080px] animate-pulse">
        <div className="h-3 w-36 rounded bg-[#f0dfda]" />
        <div className="mt-4 h-10 w-72 max-w-full rounded-lg bg-[#f0dfda]" />
        <div className="mt-3 h-4 w-[420px] max-w-full rounded bg-[#f3e7e3]" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div className="h-24 rounded-2xl bg-white shadow-sm" key={item} />
          ))}
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {[0, 1, 2, 3].map((item) => (
            <div className="h-48 rounded-2xl bg-white shadow-sm" key={item} />
          ))}
        </div>
      </div>
    </main>
  );
}
