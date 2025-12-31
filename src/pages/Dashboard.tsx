import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store';
import { getCharacters } from '../store/charactersSlice';
import {
  CharacterCard,
  SearchBar,
  Filters,
  Pagination,
  SkeletonGrid,
} from '../components';

export default function Dashboard() {
  const dispatch = useAppDispatch();
  const { characters, filters, loading, error, totalCount } = useAppSelector(
    (state) => state.characters
  );

  useEffect(() => {
    dispatch(getCharacters(filters));
  }, [dispatch, filters]);

  const handleRetry = () => {
    dispatch(getCharacters(filters));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-6">Characters</h1>
        <div className="space-y-4">
          <SearchBar />
          <Filters />
        </div>
      </div>

      {loading && <SkeletonGrid count={8} />}

      {error && !loading && (
        <div className="flex flex-col items-center justify-center py-16">
          <div className="text-red-500 text-6xl mb-4">!</div>
          <h2 className="text-xl font-semibold text-white mb-2">
            Something went wrong
          </h2>
          <p className="text-gray-400 mb-4">{error}</p>
          <button
            onClick={handleRetry}
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && characters.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16">
          <div className="text-gray-500 text-6xl mb-4">🔍</div>
          <h2 className="text-xl font-semibold text-white mb-2">
            No characters found
          </h2>
          <p className="text-gray-400">
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}

      {!loading && !error && characters.length > 0 && (
        <>
          <p className="text-gray-400 mb-4">
            Found {totalCount} character{totalCount !== 1 ? 's' : ''}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
            {characters.map((character) => (
              <CharacterCard key={character.id} character={character} />
            ))}
          </div>
          <Pagination />
        </>
      )}
    </div>
  );
}
