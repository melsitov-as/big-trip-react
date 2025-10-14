import type { JSX } from 'react';

interface SortProps {
  activeSort: string;
  onSortEvents: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function Sort({
  activeSort,
  onSortEvents,
}: SortProps): JSX.Element {
  return (
    <form className='trip-events__trip-sort  trip-sort' action='#' method='get'>
      <div className='trip-sort__item  trip-sort__item--day'>
        <input
          id='sort-day'
          className='trip-sort__input  visually-hidden'
          type='radio'
          name='trip-sort'
          value='sort-day'
          checked={activeSort === 'sort-day'}
          onChange={onSortEvents}
        />
        <label className='trip-sort__btn' htmlFor='sort-day'>
          Day
        </label>
      </div>

      <div className='trip-sort__item  trip-sort__item--event'>
        <input
          id='sort-event'
          className='trip-sort__input  visually-hidden'
          type='radio'
          name='trip-sort'
          value='sort-event'
          checked={activeSort === 'sort-event'}
          onChange={onSortEvents}
        />
        <label className='trip-sort__btn' htmlFor='sort-event'>
          Event
        </label>
      </div>

      <div className='trip-sort__item  trip-sort__item--time'>
        <input
          id='sort-time'
          className='trip-sort__input  visually-hidden'
          type='radio'
          name='trip-sort'
          value='sort-time'
          checked={activeSort === 'sort-time'}
          onChange={onSortEvents}
        />
        <label className='trip-sort__btn' htmlFor='sort-time'>
          Time
        </label>
      </div>

      <div className='trip-sort__item  trip-sort__item--price'>
        <input
          id='sort-price'
          className='trip-sort__input  visually-hidden'
          type='radio'
          name='trip-sort'
          value='sort-price'
          checked={activeSort === 'sort-price'}
          onChange={onSortEvents}
        />
        <label className='trip-sort__btn' htmlFor='sort-price'>
          Price
        </label>
      </div>

      <div className='trip-sort__item  trip-sort__item--offer'>
        <input
          id='sort-offer'
          className='trip-sort__input  visually-hidden'
          type='radio'
          name='trip-sort'
          value='sort-offer'
          checked={activeSort === 'sort-offer'}
          onChange={onSortEvents}
        />
        <label className='trip-sort__btn' htmlFor='sort-offer'>
          Offers
        </label>
      </div>
    </form>
  );
}
