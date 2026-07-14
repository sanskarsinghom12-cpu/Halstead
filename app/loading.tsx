export default function Loading() {
  return (
    <div className="container max-w-content py-16">
      <div className="skeleton h-4 w-24 mb-4" />
      <div className="skeleton h-10 w-72 mb-12" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i}>
            <div className="skeleton aspect-[4/5] w-full" />
            <div className="mt-3.5 space-y-2">
              <div className="skeleton h-3 w-16" />
              <div className="skeleton h-4 w-3/4" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
