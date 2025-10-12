import React, {
  useEffect,
  useRef,
  type ChangeEventHandler,
  type JSX,
} from 'react';
import type { WaypointMock } from '../../mock/event-mock';
import flatpickr from 'flatpickr';
import 'flatpickr/dist/flatpickr.min.css';
import dayjs, { Dayjs } from 'dayjs';

interface EventDetailsProps {
  id: string;
  eventData: WaypointMock;
  /** Функция, которая будет вызвана для закрытия (сворачивания) */
  onClose: () => void;
  onDelete: (e: React.MouseEvent) => void;
  onSave: (id: string | null) => void;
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

const cities: string[] = ['Amsterdam', 'Geneva', 'Chamonix'];

export default function EventDetails({
  id,
  eventData,
  onClose,
  onDelete,
  onSave,
  onEventTypeChange,
  prevEventsData,
  setEventsData,
  onCityChange,
  onOfferChange,
  onDateTimeStartChange,
}: EventDetailsProps): JSX.Element {
  // 💥 ХУК ДЛЯ ЗАКРЫТИЯ ПО ESC
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      // 1. Проверяем, что нажата клавиша 'Escape'
      if (event.key === 'Escape') {
        // 2. Вызываем переданную функцию закрытия
        onClose();
        setEventsData(prevEventsData);
      }
    };
    // Добавляем слушателя события к документу, когда компонент открыт
    document.addEventListener('keydown', handleEscape);

    // 3. ОЧИСТКА: Удаляем слушателя, когда компонент размонтируется
    // (т.е. когда форма закрывается)
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [onClose, prevEventsData, setEventsData]);

  const startTimeRef = useRef<HTMLInputElement>(null);
  const endTimeRef = useRef<HTMLInputElement>(null);

  // Рефы для хранения экземпляров flatpickr
  const fpStartRef = useRef<flatpickr.Instance | null>(null);
  const fpEndRef = useRef<flatpickr.Instance | null>(null);

  const handleDateTimeStartChange = (
    e: ChangeEventHandler<HTMLInputElement>
  ) => {
    // onDateTimeStartChange(date);

    console.log(e);
  };

  useEffect(() => {
    const startTimeInput = startTimeRef.current;
    const endTimeInput = endTimeRef.current;

    // Выходим, если DOM-элементы еще не смонтированы
    if (!startTimeInput || !endTimeInput) {
      return;
    }

    // --- ФУНКЦИЯ ОБНОВЛЕНИЯ СОСТОЯНИЯ REACT ---
    // Вынесем логику обновления состояния в отдельную функцию для чистоты
    const updateEventsData = (newStartDayjs: Dayjs, newEndDayjs: Dayjs) => {
      setEventsData((prevEvents) => {
        return prevEvents.map((event) => {
          if (event.id === id) {
            return {
              ...event,
              dateTimeBegin: newStartDayjs,
              dateTimeEnd: newEndDayjs,
            };
          }
          return event;
        });
      });
    };

    // --- Инициализация календаря НАЧАЛА ---
    const fpStart = flatpickr(startTimeInput, {
      enableTime: true,
      time_24hr: true,
      dateFormat: 'd/m/y H:i',
      defaultDate: eventData.dateTimeBegin.toDate(),

      // Устанавливаем максимальную дату: это дата в календаре End
      maxDate: eventData.dateTimeEnd.toDate(),

      onChange: (selectedDates) => {
        const newStartDate = selectedDates[0];

        // 1. ОБНОВЛЕНИЕ КАЛЕНДАРЯ КОНЦА (maxDate)
        // Обновляем опцию minDate для календаря конца,
        // чтобы он не позволял выбрать дату раньше начала.
        if (fpEndRef.current && newStartDate) {
          fpEndRef.current.set('minDate', newStartDate);
        }

        // 2. ОБНОВЛЕНИЕ СОСТОЯНИЯ REACT
        // Если дата начала была выбрана, обновляем стейт.
        if (newStartDate) {
          const newStartDayjs = dayjs(newStartDate);
          // Для конца используем текущее значение, если оно есть
          const currentEndDayjs = fpEndRef.current
            ? dayjs(fpEndRef.current.selectedDates[0])
            : eventData.dateTimeEnd;

          updateEventsData(newStartDayjs, currentEndDayjs);
        }
      },
    });

    // --- Инициализация календаря КОНЦА ---
    const fpEnd = flatpickr(endTimeInput, {
      enableTime: true,
      time_24hr: true,
      dateFormat: 'd/m/y H:i',
      defaultDate: eventData.dateTimeEnd.toDate(),

      // Устанавливаем минимальную дату: это дата в календаре Start
      minDate: eventData.dateTimeBegin.toDate(),

      onChange: (selectedDates) => {
        const newEndDate = selectedDates[0];

        // 1. ОБНОВЛЕНИЕ КАЛЕНДАРЯ НАЧАЛА (minDate)
        // Обновляем опцию maxDate для календаря начала,
        // чтобы он не позволял выбрать дату позже конца.
        if (fpStartRef.current && newEndDate) {
          fpStartRef.current.set('maxDate', newEndDate);
        }

        // 2. ОБНОВЛЕНИЕ СОСТОЯНИЯ REACT
        if (newEndDate) {
          const newEndDayjs = dayjs(newEndDate);
          // Для начала используем текущее значение
          const currentStartDayjs = fpStartRef.current
            ? dayjs(fpStartRef.current.selectedDates[0])
            : eventData.dateTimeBegin;

          updateEventsData(currentStartDayjs, newEndDayjs);
        }
      },
    });

    // Сохраняем экземпляры flatpickr в рефах
    fpStartRef.current = fpStart;
    fpEndRef.current = fpEnd;

    // --- Функция очистки ---
    return () => {
      if (fpStartRef.current) {
        fpStartRef.current.destroy();
        fpStartRef.current = null;
      }
      if (fpEndRef.current) {
        fpEndRef.current.destroy();
        fpEndRef.current = null;
      }
    };
    // Зависимости: id, eventData, setEventsData (нужны для правильного обновления)
  }, [id, eventData.dateTimeBegin, eventData.dateTimeEnd, setEventsData]);

  // useEffect(() => {
  //   const startTimeInput = startTimeRef.current;
  //   const endTimeInput = endTimeRef.current;

  //   let fpStart = flatpickr(startTimeInput, {
  //     // dateFormat: "d.m.Y H:i",
  //     dateFormat: 'd/m/Y H:i',
  //     enableTime: true,
  //     // dateFormat: "Y-m-d H:i",
  //     maxDate: endTimeRef.defaultValue,
  //   });

  //   let fpEnd = flatpickr(endTimeInput, {
  //     // dateFormat: "d.m.Y H:i",
  //     dateFormat: 'd/m/Y H:i',
  //     enableTime: true,
  //     // dateFormat: "Y-m-d H:i",
  //     minDate: startTimeRef.value,
  //   });

  //   return () => {
  //     fpStart.destroy();
  //     fpEnd.destroy();
  //   };
  // }, []);

  const handleEventTypeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // name будет 'event-type', а value будет 'taxi', 'bus' и т.д.
    onEventTypeChange(id, e);
  };

  const handleCityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onCityChange(id, e);
  };

  const handleOfferChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.value);
    onOfferChange(id, e);
  };

  const handleSaveClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    onSave(id);
  };

  return (
    <form className='event event--edit' action='#' method='post'>
      <header className='event__header'>
        <div className='event__type-wrapper'>
          <label
            className='event__type  event__type-btn'
            htmlFor='event-type-toggle-1'
          >
            <span className='visually-hidden'>Choose event type</span>
            <img
              className='event__type-icon'
              width='17'
              height='17'
              src={`src/assets/img/icons/${eventData.waypointType}.png`}
              alt='Event type icon'
            />
          </label>
          <input
            className='event__type-toggle  visually-hidden'
            id='event-type-toggle-1'
            type='checkbox'
          />

          <div className='event__type-list'>
            <fieldset className='event__type-group'>
              <legend className='visually-hidden'>Event type</legend>

              <div className='event__type-item'>
                <input
                  id='event-type-taxi-1'
                  className='event__type-input  visually-hidden'
                  type='radio'
                  name='event-type'
                  value='Taxi'
                  checked={eventData.waypointType === 'Taxi'}
                  // onChange={handleEventTypeChange}
                  onChange={(e) => handleEventTypeChange(e)}
                />
                <label
                  className='event__type-label  event__type-label--taxi'
                  htmlFor='event-type-taxi-1'
                >
                  Taxi
                </label>
              </div>

              <div className='event__type-item'>
                <input
                  id='event-type-bus-1'
                  className='event__type-input  visually-hidden'
                  type='radio'
                  name='event-type'
                  value='Bus'
                  checked={eventData.waypointType === 'Bus'}
                  onChange={handleEventTypeChange}
                />
                <label
                  className='event__type-label  event__type-label--bus'
                  htmlFor='event-type-bus-1'
                >
                  Bus
                </label>
              </div>

              <div className='event__type-item'>
                <input
                  id='event-type-train-1'
                  className='event__type-input  visually-hidden'
                  type='radio'
                  name='event-type'
                  value='Train'
                  checked={eventData.waypointType === 'Train'}
                  onChange={handleEventTypeChange}
                />
                <label
                  className='event__type-label  event__type-label--train'
                  htmlFor='event-type-train-1'
                >
                  Train
                </label>
              </div>

              <div className='event__type-item'>
                <input
                  id='event-type-ship-1'
                  className='event__type-input  visually-hidden'
                  type='radio'
                  name='event-type'
                  value='Ship'
                  checked={eventData.waypointType === 'Ship'}
                  onChange={handleEventTypeChange}
                />
                <label
                  className='event__type-label  event__type-label--ship'
                  htmlFor='event-type-ship-1'
                >
                  Ship
                </label>
              </div>

              <div className='event__type-item'>
                <input
                  id='event-type-drive-1'
                  className='event__type-input  visually-hidden'
                  type='radio'
                  name='event-type'
                  value='Drive'
                  checked={eventData.waypointType === 'Drive'}
                  onChange={handleEventTypeChange}
                />
                <label
                  className='event__type-label  event__type-label--drive'
                  htmlFor='event-type-drive-1'
                >
                  Drive
                </label>
              </div>

              <div className='event__type-item'>
                <input
                  id='event-type-flight-1'
                  className='event__type-input  visually-hidden'
                  type='radio'
                  name='event-type'
                  value='Flight'
                  checked={eventData.waypointType === 'Flight'}
                  onChange={handleEventTypeChange}
                />
                <label
                  className='event__type-label  event__type-label--flight'
                  htmlFor='event-type-flight-1'
                >
                  Flight
                </label>
              </div>

              <div className='event__type-item'>
                <input
                  id='event-type-check-in-1'
                  className='event__type-input  visually-hidden'
                  type='radio'
                  name='event-type'
                  value='Check-in'
                  checked={eventData.waypointType === 'Check-in'}
                  onChange={handleEventTypeChange}
                />
                <label
                  className='event__type-label  event__type-label--check-in'
                  htmlFor='event-type-check-in-1'
                >
                  Check-in
                </label>
              </div>

              <div className='event__type-item'>
                <input
                  id='event-type-sightseeing-1'
                  className='event__type-input  visually-hidden'
                  type='radio'
                  name='event-type'
                  value='Sightseeing'
                  checked={eventData.waypointType === 'Sightseeing'}
                  onChange={handleEventTypeChange}
                />
                <label
                  className='event__type-label  event__type-label--sightseeing'
                  htmlFor='event-type-sightseeing-1'
                >
                  Sightseeing
                </label>
              </div>

              <div className='event__type-item'>
                <input
                  id='event-type-restaurant-1'
                  className='event__type-input  visually-hidden'
                  type='radio'
                  name='event-type'
                  value='Restaurant'
                  checked={eventData.waypointType === 'Restaurant'}
                  onChange={handleEventTypeChange}
                />
                <label
                  className='event__type-label  event__type-label--restaurant'
                  htmlFor='event-type-restaurant-1'
                >
                  Restaurant
                </label>
              </div>
            </fieldset>
          </div>
        </div>

        <div className='event__field-group  event__field-group--destination'>
          <label
            className='event__label  event__type-output'
            htmlFor='event-destination-1'
          >
            {eventData.waypointType}
          </label>
          <input
            className='event__input event__input--destination'
            id='event-destination-1'
            type='text'
            name='event-destination'
            value={eventData.city}
            onChange={handleCityChange}
            list='destination-list-1'
          />
          <datalist id='destination-list-1'>
            {/* Генерация опций из массива */}
            {cities.map((city) => (
              <option key={city} value={city}></option>
            ))}
          </datalist>
        </div>

        <div className='event__field-group  event__field-group--time'>
          <label className='visually-hidden' htmlFor='event-start-time-1'>
            From
          </label>
          <input
            className='event__input  event__input--time'
            id='event-start-time-1'
            type='text'
            ref={startTimeRef}
            // Используем заранее отформатированное значение
            // value={startTimeInitialValue}
            defaultValue={eventData.dateTimeBegin.format('DD/MM/YY HH:mm')}
          />
          &mdash;
          <label className='visually-hidden' htmlFor='event-end-time-1'>
            To
          </label>
          <input
            className='event__input  event__input--time'
            id='event-end-time-1'
            type='text'
            ref={endTimeRef}
            // Используем заранее отформатированное значение
            // defaultValue={endTimeInitialValue}
            defaultValue={eventData.dateTimeEnd.format('DD/MM/YY HH:mm')}
          />
        </div>

        <div className='event__field-group  event__field-group--price'>
          <label className='event__label' htmlFor='event-price-1'>
            <span className='visually-hidden'>Price</span>
            &euro; {eventData.totalPrice}
          </label>
          <input
            className='event__input  event__input--price'
            id='event-price-1'
            type='text'
            name='event-price'
            value=''
          />
        </div>

        <button
          className='event__save-btn  btn  btn--blue'
          type='submit'
          onClick={handleSaveClick}
        >
          Save
        </button>
        <button className='event__reset-btn' type='reset' onClick={onDelete}>
          Delete
        </button>
        <button className='event__rollup-btn' type='button' onClick={onClose}>
          <span className='visually-hidden'>Open event</span>
        </button>
      </header>
      <section className='event__details'>
        <section className='event__section  event__section--offers'>
          {eventData.offers && (
            <h3 className='event__section-title  event__section-title--offers'>
              Offers
            </h3>
          )}
          <div className='event__available-offers'>
            {eventData.offers &&
              Object.entries(eventData.offers).map(([key, offer]) => (
                // Обязательно добавляем уникальный key!
                <div className='event__offer-selector'>
                  <input
                    className='event__offer-checkbox  visually-hidden'
                    id={`event-offer-${key}-1`}
                    type='checkbox'
                    name='event-offer-luggage'
                    value={offer.offer}
                    checked={
                      eventData.offers?.[`${offer.offer}`]?.isChecked || false
                    }
                    onChange={handleOfferChange}
                  />
                  <label
                    className='event__offer-label'
                    htmlFor={`event-offer-${key}-1`}
                  >
                    <span className='event__offer-title'>{offer.offer}</span>+
                    &euro;&nbsp;
                    <span className='event__offer-price'>{offer.price}</span>
                  </label>
                </div>
              ))}
          </div>
        </section>

        <section className='event__section  event__section--destination'>
          <h3 className='event__section-title  event__section-title--destination'>
            Destination
          </h3>
          <p className='event__destination-description'>
            {/* Geneva is a city in Switzerland that lies at the southern tip of
            expansive Lac Léman (Lake Geneva). Surrounded by the Alps and Jura
            mountains, the city has views of dramatic Mont Blanc. */}
            {eventData.description}
          </p>

          {eventData.photos && (
            <div className='event__photos-container'>
              <div className='event__photos-tape'>
                {/* ИСПРАВЛЕНИЕ 1: Оберните вызов map в фигурные скобки */}
                {eventData.photos.map((photo, index) => (
                  <img
                    className='event__photo'
                    // ИСПРАВЛЕНИЕ 2: Добавьте обязательный атрибут key
                    key={index}
                    src={photo}
                    alt='Event photo'
                  />
                ))}
              </div>
            </div>
          )}

          {/* <img
                className='event__photo'
                src='src/assets/img/photos/1.jpg'
                alt='Event photo'
              />
              <img
                className='event__photo'
                src='src/assets/img/photos/2.jpg'
                alt='Event photo'
              />
              <img
                className='event__photo'
                src='src/assets/img/photos/3.jpg'
                alt='Event photo'
              />
              <img
                className='event__photo'
                src='src/assets/img/photos/4.jpg'
                alt='Event photo'
              />
              <img
                className='event__photo'
                src='src/assets/img/photos/5.jpg'
                alt='Event photo'
              /> */}
        </section>
      </section>
    </form>
  );
}
