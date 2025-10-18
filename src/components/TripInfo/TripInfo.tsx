import type { JSX } from 'react';

type TripInfoProps = {
  route: string;
};

export default function TripInfo({ route }: TripInfoProps): JSX.Element {
  return (
    <section className='trip-main__trip-info  trip-info'>
      <div className='trip-info__main'>
        <h1 className='trip-info__title'>{route}</h1>

        <p className='trip-info__dates'>Mar 18&nbsp;&mdash;&nbsp;20</p>
      </div>

      <p className='trip-info__cost'>
        Total: &euro;&nbsp;
        <span className='trip-info__cost-value'>1230</span>
      </p>
    </section>
  );
}
