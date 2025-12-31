import { Link } from 'react-router-dom';
import type { Character } from '../types';
import { useAppDispatch, useAppSelector } from '../store';
import { toggleFavorite } from '../store/favoritesSlice';

interface CharacterCardProps {
  character: Character;
}

const statusColors = {
  Alive: 'bg-green-500',
  Dead: 'bg-red-500',
  unknown: 'bg-gray-500',
};

export default function CharacterCard({ character }: CharacterCardProps) {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector((state) => state.favorites.favorites);
  const isFavorite = favorites.some((fav) => fav.id === character.id);

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleFavorite(character));
  };

  return (
    <Link
      to={`/character/${character.id}`}
      className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] flex flex-col"
    >
      <div className="relative">
        <img
          src={character.image}
          alt={character.name}
          className="w-full h-48 object-cover"
        />
        <button
          onClick={handleToggleFavorite}
          className="absolute top-2 right-2 p-2 bg-gray-900/70 rounded-full hover:bg-gray-900 transition-colors"
          title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <span className={`text-xl ${isFavorite ? 'text-yellow-400' : 'text-gray-400'}`}>
            {isFavorite ? '★' : '☆'}
          </span>
        </button>
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="text-lg font-bold text-white truncate">{character.name}</h3>
        <div className="flex items-center gap-2 mt-2">
          <span
            className={`w-2 h-2 rounded-full ${statusColors[character.status]}`}
          />
          <span className="text-gray-300 text-sm">
            {character.status} - {character.species}
          </span>
        </div>
        <p className="text-gray-400 text-sm mt-2">
          Last known location:
        </p>
        <p className="text-gray-200 text-sm truncate">{character.location.name}</p>
      </div>
    </Link>
  );
}
