import type { JSX } from 'react';
import type { Offer, WaypointMock } from '../../mock/event-mock';
import EventDetails from '../EventDetails/EventDetails';
import type { Dayjs } from 'dayjs';

interface WaypointMockProps {
  id: string;
  eventData: WaypointMock;
  /** Состояние открытия/закрытия элемента */
  isOpen: boolean;
  /** Функция-обработчик клика */
  onClose: (id: string) => void;
  onDelete: (id: string) => void;
  onSave: (id: string | null) => void;
  isFavorite: boolean; // Текущий статус
  onToggleFavorite: (id: string) => void; // Функция для изменения статуса
  onEventTypeChange: (
    idToToggle: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => void;
  prevEventsData: WaypointMock[];
  setEventsData: React.Dispatch<React.SetStateAction<WaypointMock[]>>;
  onCityChange: (
    idToToggle: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => void;
  onOfferChange: (
    idToToggle: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => void;
  onDateTimeStartChange: (date: string) => void;
}

export default function Event({
  id,
  eventData,
  isOpen,
  onClose,
  onDelete,
  onSave,
  isFavorite,
  onToggleFavorite,
  onEventTypeChange,
  prevEventsData,
  setEventsData,
  onCityChange,
  onOfferChange,
  onDateTimeStartChange,
}: WaypointMockProps): JSX.Element {
  const handleClose = () => {
    onClose(id);
  };

  const handleDeleteClick = (e: React.MouseEvent) => {
    // 💥 Это предотвращает срабатывание onClick (toggle) аккордеона
    e.stopPropagation();

    // Вызываем функцию удаления, передавая ID текущего элемента
    onDelete(id);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    // 💥 Обязательно предотвращаем всплытие, чтобы не сработал onClick аккордеона!
    e.stopPropagation();

    // Вызываем переданную функцию
    onToggleFavorite(id);
  };

  return isOpen ? (
    <EventDetails
      id={id}
      eventData={eventData}
      // Передаем обработчик клика в EventDetails.
      // Он будет использоваться для кнопки "Cancel" или "Свернуть".
      onClose={handleClose}
      onDelete={handleDeleteClick}
      onSave={onSave}
      onEventTypeChange={onEventTypeChange}
      prevEventsData={prevEventsData}
      setEventsData={setEventsData}
      onCityChange={onCityChange}
      onOfferChange={onOfferChange}
      onDateTimeStartChange={onDateTimeStartChange}
    />
  ) : (
    <div className='event'>
      <time className='event__date' dateTime='2019-03-18'>
        {/* MAR 18 */}
        {eventData.dateTimeBegin.format('MMM DD')}
      </time>
      <div className='event__type'>
        <img
          className='event__type-icon'
          width='42'
          height='42'
          src={`src/assets/img/icons/${eventData.waypointType}.png`}
          alt='Event type icon'
        />
      </div>
      <h3 className='event__title'>
        {eventData.waypointType} {eventData.city}
      </h3>
      <div className='event__schedule'>
        <p className='event__time'>
          <time className='event__start-time' dateTime='2019-03-18T10:30'>
            {eventData.dateTimeBegin.format('HH:mm')}
          </time>
          &mdash;
          <time className='event__end-time' dateTime='2019-03-18T11:00'>
            {eventData.dateTimeEnd.format('HH:mm')}
          </time>
        </p>
        <p className='event__duration'>{eventData.dateTimeDifference}</p>
      </div>
      <p className='event__price'>
        &euro;&nbsp;
        <span className='event__price-value'>{eventData.totalPrice}</span>
      </p>
      <h4 className='visually-hidden'>Offers:</h4>
      <ul className='event__selected-offers'>
        {eventData.offers &&
          Object.entries(eventData.offers).map(
            ([key, offer]) =>
              // Обязательно добавляем уникальный key!
              offer.isChecked && (
                <li className='event__offer' key={offer.id}>
                  <span className='event__offer-title'>
                    {offer.offer}&nbsp;
                    <span className='event__offer-price'>
                      +&euro;&nbsp;{offer.price}&nbsp;
                    </span>
                  </span>
                </li>
              )
          )}
      </ul>
      <button
        className={`event__favorite-btn ${
          eventData.isFavorite ? 'event__favorite-btn--active' : ''
        }`}
        type='button'
        onClick={handleFavoriteClick}
      >
        <span className='visually-hidden'>Add to favorite</span>
        <svg
          className='event__favorite-icon'
          width='28'
          height='28'
          viewBox='0 0 28 28'
        >
          <path d='M14 21l-8.22899 4.3262 1.57159-9.1631L.685209 9.67376 9.8855 8.33688 14 0l4.1145 8.33688 9.2003 1.33688-6.6574 6.48934 1.5716 9.1631L14 21z' />
        </svg>
      </button>
      <button className='event__rollup-btn' type='button' onClick={handleClose}>
        <span className='visually-hidden'>Open event</span>
      </button>
    </div>
  );
}
