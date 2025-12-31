import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store';
import { getCharacterById, clearSelectedCharacter } from '../store/charactersSlice';
import { toggleFavorite } from '../store/favoritesSlice';
import { CharacterDetailSkeleton } from '../components';
import { fetchEpisodeByUrl } from '../api/rickAndMorty';
import type { Episode } from '../types';

const statusColors = {
  Alive: 'bg-green-500',
  Dead: 'bg-red-500',
  unknown: 'bg-gray-500',
};

export default function CharacterDetail() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { selectedCharacter, detailLoading, detailError } = useAppSelector(
    (state) => state.characters
  );
  const favorites = useAppSelector((state) => state.favorites.favorites);
  const [firstEpisode, setFirstEpisode] = useState<Episode | null>(null);
  const [episodeLoading, setEpisodeLoading] = useState(false);

  const isFavorite = selectedCharacter
    ? favorites.some((fav) => fav.id === selectedCharacter.id)
    : false;

  useEffect(() => {
    if (id) {
      dispatch(getCharacterById(Number(id)));
    }
    return () => {
      dispatch(clearSelectedCharacter());
    };
  }, [dispatch, id]);

  useEffect(() => {
    const loadFirstEpisode = async () => {
      if (selectedCharacter?.episode?.[0]) {
        setEpisodeLoading(true);
        try {
          const episode = await fetchEpisodeByUrl(selectedCharacter.episode[0]);
          setFirstEpisode(episode);
        } catch (error) {
          console.error('Failed to load episode:', error);
        } finally {
          setEpisodeLoading(false);
        }
      }
    };
    loadFirstEpisode();
  }, [selectedCharacter]);

  const handleToggleFavorite = () => {
    if (selectedCharacter) {
      dispatch(toggleFavorite(selectedCharacter));
    }
  };

  const handleRetry = () => {
    if (id) {
      dispatch(getCharacterById(Number(id)));
    }
  };

  if (detailLoading) {
    return <CharacterDetailSkeleton />;
  }

  if (detailError) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Link
          to="/"
          className="inline-flex items-center text-gray-400 hover:text-white mb-6 transition-colors"
        >
          ← Back to characters
        </Link>
        <div className="flex flex-col items-center justify-center py-16">
          <div className="text-red-500 text-6xl mb-4">!</div>
          <h2 className="text-xl font-semibold text-white mb-2">
            Failed to load character
          </h2>
          <p className="text-gray-400 mb-4">{detailError}</p>
          <button
            onClick={handleRetry}
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!selectedCharacter) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Link
          to="/"
          className="inline-flex items-center text-gray-400 hover:text-white mb-6 transition-colors"
        >
          ← Back to characters
        </Link>
        <div className="flex flex-col items-center justify-center py-16">
          <div className="text-gray-500 text-6xl mb-4">🤷</div>
          <h2 className="text-xl font-semibold text-white">Character not found</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Link
        to="/"
        className="inline-flex items-center text-gray-400 hover:text-white mb-6 transition-colors"
      >
        ← Back to characters
      </Link>

      <div className="bg-gray-800 rounded-lg overflow-hidden shadow-xl">
        <div className="md:flex">
          <div className="md:w-1/3">
            <img
              src={selectedCharacter.image}
              alt={selectedCharacter.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 md:w-2/3">
            <div className="flex items-start justify-between mb-4">
              <h1 className="text-3xl font-bold text-white">
                {selectedCharacter.name}
              </h1>
              <button
                onClick={handleToggleFavorite}
                className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
                  isFavorite
                    ? 'bg-yellow-500 text-black hover:bg-yellow-600'
                    : 'bg-gray-700 text-white hover:bg-gray-600'
                }`}
              >
                <span>{isFavorite ? '★' : '☆'}</span>
                {isFavorite ? 'Favorited' : 'Add to Favorites'}
              </button>
            </div>

            <div className="grid gap-4">
              <div className="flex items-center gap-3">
                <span
                  className={`w-3 h-3 rounded-full ${statusColors[selectedCharacter.status]}`}
                />
                <span className="text-lg text-gray-200">
                  {selectedCharacter.status} - {selectedCharacter.species}
                </span>
              </div>

              {selectedCharacter.type && (
                <div>
                  <span className="text-gray-400">Type:</span>
                  <span className="ml-2 text-white">{selectedCharacter.type}</span>
                </div>
              )}

              <div>
                <span className="text-gray-400">Gender:</span>
                <span className="ml-2 text-white">{selectedCharacter.gender}</span>
              </div>

              <div>
                <span className="text-gray-400">Origin:</span>
                <span className="ml-2 text-white">{selectedCharacter.origin.name}</span>
              </div>

              <div>
                <span className="text-gray-400">Last known location:</span>
                <span className="ml-2 text-white">{selectedCharacter.location.name}</span>
              </div>

              <div>
                <span className="text-gray-400">First seen in:</span>
                {episodeLoading ? (
                  <span className="ml-2 text-gray-500">Loading...</span>
                ) : firstEpisode ? (
                  <span className="ml-2 text-white">
                    {firstEpisode.name} ({firstEpisode.episode})
                  </span>
                ) : (
                  <span className="ml-2 text-gray-500">Unknown</span>
                )}
              </div>

              <div>
                <span className="text-gray-400">Total episodes:</span>
                <span className="ml-2 text-white">
                  {selectedCharacter.episode.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
