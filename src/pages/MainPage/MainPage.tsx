import type { JSX } from 'react';
import Header from '../../components/Header/Header';
import Navigation from '../../components/Navigation/Navigation';
import Filter from '../../components/Filter/Filter';
import Sort from '../../components/Sort/Sort';
import _Event from '../../components/Event/_Event';

const events = ['event1', 'event2', 'event3', 'event4', 'event5'];

export default function MainPage(): JSX.Element {
  return (
    <>
      <Header />
      <Sort />

      <ul className='trip-events__list'>
        {events.map((event, index) => (
          <li className='trip-events__item' key={'event' + index}>
            <_Event />
          </li>
        ))}
      </ul>
    </>
  );
}
