import { useEffect, useState, type JSX, type MouseEventHandler } from 'react';
import Filter from '../Filter/Filter';
import Navigation from '../Navigation/Navigation';
import TripInfo from '../TripInfo/TripInfo';

interface HeaderProps {
  // activeFilter: string | undefined;
  onFilterEvents:
    | ((e: React.ChangeEvent<HTMLInputElement>) => void)
    | undefined;
  onNewEventOpen: ((flag: boolean) => void) | undefined;
  route: string;
}

export default function Header({
  // activeFilter,
  onFilterEvents,
  onNewEventOpen,
}: HeaderProps): JSX.Element {
  const [currentPath, setCurrentPath] = useState('');
  const [route, setRoute] = useState<string>('');

  const openNewEventHandler = (flag: boolean) => {
    if (!onNewEventOpen) {
      return undefined;
    }
    return () => onNewEventOpen(flag);
  };

  useEffect(() => {
    const getPathFromHash = () => {
      const href = window.location.href;
      console.log(href);
      setCurrentPath(href);
    };

    getPathFromHash();

    window.addEventListener('hashchange', getPathFromHash);
    return () => {
      window.removeEventListener('hashchange', getPathFromHash);
    };
  }, []);

  useEffect(() => {
    console.log('currentPath обновлено:', currentPath);
  }, [currentPath]);

  const renderFilter = () => {
    if (currentPath !== 'http://localhost:5173/stats') {
      return (
        // <Filter onFilterEvents={onFilterEvents} activeFilter={activeFilter} />
        <Filter onFilterEvents={onFilterEvents} />
      );
    }

    return null;
  };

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
          <TripInfo route={route} />

          <div className='trip-main__trip-controls  trip-controls'>
            <Navigation />

            {renderFilter()}
          </div>

          <button
            className='trip-main__event-add-btn  btn  btn--big  btn--yellow'
            type='button'
            onClick={openNewEventHandler(true)}
          >
            New event
          </button>
        </div>
      </div>
    </header>
  );
}
