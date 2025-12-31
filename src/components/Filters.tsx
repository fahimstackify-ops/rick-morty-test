import { useAppDispatch, useAppSelector } from '../store';
import { setFilters } from '../store/charactersSlice';

const statusOptions = ['', 'Alive', 'Dead', 'unknown'];
const speciesOptions = ['', 'Human', 'Alien', 'Humanoid', 'Robot', 'Animal', 'Mythological Creature', 'Poopybutthole', 'Cronenberg'];

export default function Filters() {
  const dispatch = useAppDispatch();
  const { status, species } = useAppSelector((state) => state.characters.filters);

  return (
    <div className="flex flex-wrap gap-4">
      <div className="flex-1 min-w-[150px]">
        <label className="block text-sm text-gray-400 mb-1">Status</label>
        <select
          value={status}
          onChange={(e) => dispatch(setFilters({ status: e.target.value }))}
          className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-green-500 transition-colors cursor-pointer"
        >
          {statusOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt || 'All Status'}
            </option>
          ))}
        </select>
      </div>
      <div className="flex-1 min-w-[150px]">
        <label className="block text-sm text-gray-400 mb-1">Species</label>
        <select
          value={species}
          onChange={(e) => dispatch(setFilters({ species: e.target.value }))}
          className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-green-500 transition-colors cursor-pointer"
        >
          {speciesOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt || 'All Species'}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
