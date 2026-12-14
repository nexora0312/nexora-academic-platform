export default function LecturerLoading() {
    return (
        <main
            aria-busy="true"
            aria-label="Loading lecturer dashboard"
            className="min-h-screen bg-[#fff3f1] px-4 py-8 sm:px-7 lg:px-10"
        >
            <div className="mx-auto max-w-360 animate-pulse">
                <div className="h-3 w-56 rounded bg-[#f0dfda]" />
                <div className="mt-4 h-9 w-72 max-w-full rounded-lg bg-[#f0dfda]" />
                <div className="mt-3 h-4 w-105 max-w-full rounded bg-[#f3e7e3]" />
                <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                    {[0, 1, 2, 3].map((item) => (
                        <div className="h-20 rounded-xl bg-white" key={item} />
                    ))}
                </div>
                <div className="mt-5 grid gap-4 xl:grid-cols-[minmax(0,1.7fr)_minmax(320px,0.9fr)]">
                    {[0, 1, 2].map((item) => (
                        <div className="h-52 rounded-xl bg-white" key={item} />
                    ))}
                </div>
            </div>
        </main>
    );
}