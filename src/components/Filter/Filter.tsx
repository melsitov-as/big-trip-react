import type { JSX } from 'react';
import { useAppSelector } from '../../hooks';

interface FilterProps {
  // activeFilter: string | undefined;
  onFilterEvents:
    | ((e: React.ChangeEvent<HTMLInputElement>) => void)
    | undefined;
}

export default function Filter({
  // activeFilter,
  onFilterEvents,
}: FilterProps): JSX.Element {
  const activeFilterType = useAppSelector((state) => state.filterType);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!onFilterEvents) {
      return null;
    }

    onFilterEvents(e);
  };

  return (
    <div className='trip-controls__filters'>
      <h2 className='visually-hidden'>Filter events</h2>
      <form className='trip-filters' action='#' method='get'>
        <div className='trip-filters__filter'>
          <input
            id='filter-everything'
            className='trip-filters__filter-input  visually-hidden'
            type='radio'
            name='trip-filter'
            value='everything'
            checked={activeFilterType === 'everything'}
            onChange={onFilterEvents}
          />
          <label
            className='trip-filters__filter-label'
            htmlFor='filter-everything'
          >
            Everything
          </label>
        </div>

        <div className='trip-filters__filter'>
          <input
            id='filter-future'
            className='trip-filters__filter-input  visually-hidden'
            type='radio'
            name='trip-filter'
            value='future'
            checked={activeFilterType === 'future'}
            onChange={onFilterEvents}
          />
          <label className='trip-filters__filter-label' htmlFor='filter-future'>
            Future
          </label>
        </div>

        <div className='trip-filters__filter'>
          <input
            id='filter-past'
            className='trip-filters__filter-input  visually-hidden'
            type='radio'
            name='trip-filter'
            value='past'
            checked={activeFilterType === 'past'}
            onChange={onFilterEvents}
          />
          <label className='trip-filters__filter-label' htmlFor='filter-past'>
            Past
          </label>
        </div>

        <button className='visually-hidden' type='submit'>
          Accept filter
        </button>
      </form>
    </div>
  );
}
