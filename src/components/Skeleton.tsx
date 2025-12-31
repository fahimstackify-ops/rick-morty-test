export function CharacterCardSkeleton() {
  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden animate-pulse">
      <div className="w-full h-48 bg-gray-700" />
      <div className="p-4">
        <div className="h-6 bg-gray-700 rounded w-3/4 mb-2" />
        <div className="h-4 bg-gray-700 rounded w-1/2 mb-2" />
        <div className="h-3 bg-gray-700 rounded w-full mt-4" />
        <div className="h-4 bg-gray-700 rounded w-2/3 mt-1" />
      </div>
    </div>
  );
}

export function CharacterDetailSkeleton() {
  return (
    <div className="max-w-4xl mx-auto p-6 animate-pulse">
      <div className="h-8 bg-gray-700 rounded w-24 mb-6" />
      <div className="bg-gray-800 rounded-lg overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/3">
            <div className="w-full h-80 bg-gray-700" />
          </div>
          <div className="p-6 md:w-2/3">
            <div className="h-8 bg-gray-700 rounded w-1/2 mb-4" />
            <div className="space-y-3">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-4 bg-gray-700 rounded w-3/4" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SkeletonGrid({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {[...Array(count)].map((_, i) => (
        <CharacterCardSkeleton key={i} />
      ))}
    </div>
  );
}
