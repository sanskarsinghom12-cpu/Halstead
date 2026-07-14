export default function SkeletonCard() {
  return (
    <div>
      <div className="skeleton aspect-[4/5] w-full" />
      <div className="mt-3.5 space-y-2">
        <div className="skeleton h-3 w-16" />
        <div className="skeleton h-4 w-3/4" />
        <div className="skeleton h-3 w-12" />
      </div>
    </div>
  );
}
