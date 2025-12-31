import { useAppSelector } from '../store';
import { CharacterCard } from '../components';
import { Link } from 'react-router-dom';

export default function Favorites() {
  const favorites = useAppSelector((state) => state.favorites.favorites);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-white mb-6">
        Favorites
        {favorites.length > 0 && (
          <span className="ml-3 text-lg font-normal text-gray-400">
            ({favorites.length} character{favorites.length !== 1 ? 's' : ''})
          </span>
        )}
      </h1>

      {favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16">
          <div className="text-gray-500 text-6xl mb-4">☆</div>
          <h2 className="text-xl font-semibold text-white mb-2">
            No favorites yet
          </h2>
          <p className="text-gray-400 mb-6">
            Start exploring characters and pin your favorites!
          </p>
          <Link
            to="/"
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Browse Characters
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favorites.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      )}
    </div>
  );
}
