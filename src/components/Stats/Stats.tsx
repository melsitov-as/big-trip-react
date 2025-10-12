import type { JSX } from 'react';

export default function Stats(): JSX.Element {
  return (
    <section className='statistics'>
      <h2 className='visually-hidden'>Trip statistics</h2>

      <img
        src='src/assets/img/big-trip-stats-markup.png'
        alt='Пример диаграмм'
      />

      <div className='statistics__item'>
        <canvas className='statistics__chart' id='money' width='900'></canvas>
      </div>

      <div className='statistics__item'>
        <canvas className='statistics__chart' id='type' width='900'></canvas>
      </div>

      <div className='statistics__item'>
        <canvas className='statistics__chart' id='time' width='900'></canvas>
      </div>
    </section>
  );
}
