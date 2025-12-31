import { NavLink } from 'react-router-dom';
import { useAppSelector } from '../store';

export default function Navigation() {
  const favoritesCount = useAppSelector((state) => state.favorites.favorites.length);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `px-4 py-2 rounded-lg transition-colors ${
      isActive
        ? 'bg-green-600 text-white'
        : 'text-gray-300 hover:bg-gray-800 hover:text-white'
    }`;

  return (
    <nav className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <NavLink to="/" className="flex items-center gap-2">
            <span className="text-2xl">🛸</span>
            <span className="text-xl font-bold text-white">Rick & Morty</span>
          </NavLink>
          <div className="flex items-center gap-2">
            <NavLink to="/" className={linkClass}>
              Characters
            </NavLink>
            <NavLink to="/favorites" className={linkClass}>
              Favorites
              {favoritesCount > 0 && (
                <span className="ml-2 px-2 py-0.5 bg-yellow-500 text-black text-xs rounded-full">
                  {favoritesCount}
                </span>
              )}
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}
