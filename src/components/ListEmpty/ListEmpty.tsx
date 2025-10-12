import type { JSX } from 'react';

export default function ListEmpty(): JSX.Element {
  return (
    <p className='trip-events__msg'>
      Click New Event to create your first point
    </p>
  );
}
