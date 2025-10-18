import type { JSX } from 'react';

export default function Navigation(): JSX.Element {
  return (
    <div className='trip-controls__navigation'>
      <h2 className='visually-hidden'>Switch trip view</h2>
      <nav className='trip-controls__trip-tabs  trip-tabs'>
        <a className='trip-tabs__btn  trip-tabs__btn--active' href='/'>
          Table
        </a>
        <a className='trip-tabs__btn' href='/stats'>
          Stats
        </a>
      </nav>
    </div>
  );
}
