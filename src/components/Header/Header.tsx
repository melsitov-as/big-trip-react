import type { JSX } from 'react';
import Filter from '../Filter/Filter';
import Navigation from '../Navigation/Navigation';
import TripInfo from '../TripInfo/TripInfo';

interface HeaderProps {
  activeFilter: string;
  onFilterEvents: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function Header({
  activeFilter,
  onFilterEvents,
}: HeaderProps): JSX.Element {
  return (
    <header className='page-header'>
      <div className='page-body__container  page-header__container'>
        <img
          className='page-header__logo'
          src='src/assets/img/logo.png'
          width='42'
          height='42'
          alt='Trip logo'
        />

        <div className='trip-main'>
          <TripInfo />

          <div className='trip-main__trip-controls  trip-controls'>
            <Navigation />
            <Filter
              onFilterEvents={onFilterEvents}
              activeFilter={activeFilter}
            />
          </div>

          <button
            className='trip-main__event-add-btn  btn  btn--big  btn--yellow'
            type='button'
            disabled
          >
            New event
          </button>
        </div>
      </div>
    </header>
  );
}
