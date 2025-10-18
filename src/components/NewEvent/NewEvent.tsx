import {
  useEffect,
  useRef,
  type Dispatch,
  type JSX,
  type SetStateAction,
} from 'react';
import {
  CHECK_IN_OFFERS_LIST,
  DRIVE_OFFERS_LIST,
  FLIGHT_OFFERS_LIST,
  getOffersObjTemplate,
  SIGHTSEEING_OFFERS_LIST,
  TAXI_OFFERS_LIST,
  type OffersObject,
  type WaypointMock,
  type WaypointType,
} from '../../mock/event-mock';
import { nanoid } from 'nanoid';
import flatpickr from 'flatpickr';
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';

interface NewEventProps {
  onNewEventOpen: (flag: boolean) => void;
  newEvent: WaypointMock | null;
  setNewEvent: Dispatch<SetStateAction<WaypointMock | null>>;
  eventsData: WaypointMock[] | null;
  setEventsData: Dispatch<WaypointMock[] | null>;
}

const cities: string[] = ['Amsterdam', 'Geneva', 'Chamonix'];

export default function NewEvent({
  onNewEventOpen,
  newEvent,
  setNewEvent,
  eventsData,
  setEventsData,
}: NewEventProps): JSX.Element {
  const saveNewEventHandler = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    if (!newEvent) {
      console.error('New event data is null. Cannot save.');
      return;
    }

    const eventWithId = {
      ...newEvent,
      id: nanoid(),
    };
    let newEventsData = [...(eventsData || []), eventWithId];
    setEventsData(newEventsData);
    onNewEventOpen(false);
  };

  const openNewEventHandler = (flag: boolean) => {
    console.log('newEvent: ', newEvent);

    return () => onNewEventOpen(flag);
  };

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onNewEventOpen(false);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [onNewEventOpen]);
  const setNewEventType = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newWaypointType = e.target.value as WaypointType;
    setNewEvent((newEvent) => {
      if (!newEvent) {
        console.error('prevEvent is null, cannot update type/offers.');
        return null;
      }

      let newOffers: OffersObject | undefined = undefined;
      switch (newWaypointType) {
        case 'Taxi':
          newOffers = getOffersObjTemplate(TAXI_OFFERS_LIST, false);
          break;
        case 'Bus':
        case 'Train':
        case 'Ship':
        case 'Restaurant':
          newOffers = undefined;
          break;
        case 'Drive':
          newOffers = getOffersObjTemplate(DRIVE_OFFERS_LIST, false);
          break;
        case 'Flight':
          newOffers = getOffersObjTemplate(FLIGHT_OFFERS_LIST, false);
          break;
        case 'Check-in':
          newOffers = getOffersObjTemplate(CHECK_IN_OFFERS_LIST, false);
          break;
        case 'Sightseeing':
          newOffers = getOffersObjTemplate(SIGHTSEEING_OFFERS_LIST, false);
          break;
      }
      return {
        ...newEvent,
        waypointType: newWaypointType,
        offers: newOffers,
      };
    });
  };

  //offers
  const handleOfferChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const offerName = e.target.value;

    console.log(offerName);

    if (!newEvent?.offers) {
      return newEvent;
    }

    const currentOffer = newEvent?.offers[offerName];

    if (!currentOffer) {
      return newEvent;
    }

    const newIsChecked = !currentOffer.isChecked;

    const updatedOffers = {
      ...newEvent.offers,
      [offerName]: {
        ...currentOffer,
        isChecked: newIsChecked,
      },
    };

    let newTotalPrice = newEvent.totalPrice;

    if (newIsChecked) {
      newTotalPrice = (newEvent.totalPrice ?? 0) + currentOffer.price;
    } else {
      newTotalPrice = (newEvent.totalPrice ?? 0) - currentOffer.price;
    }
    setNewEvent((newEvent) => {
      if (!newEvent) {
        console.error('prevEvent is null, cannot update type/offers.');
        return null;
      }

      return {
        ...newEvent,
        offers: updatedOffers,
        totalPrice: newTotalPrice,
      };
    });
  };

  useEffect(() => {
    console.log(newEvent?.waypointType);
    console.log(newEvent?.offers);
  }, [newEvent]);

  const onCityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.value);

    const newCity = e.target.value as string | undefined;
    setNewEvent((newEvent) => {
      if (!newEvent) {
        console.error('prevEvent is null, cannot update type/offers.');
        return null;
      }

      return {
        ...newEvent,
        city: newCity,
      };
    });
  };

  const startTimeRef = useRef<HTMLInputElement>(null);
  const endTimeRef = useRef<HTMLInputElement>(null);

  const fpStartRef = useRef<flatpickr.Instance | null>(null);
  const fpEndRef = useRef<flatpickr.Instance | null>(null);

  useEffect(() => {
    const startTimeInput = startTimeRef.current;
    const endTimeInput = endTimeRef.current;

    if (!startTimeInput || !endTimeInput) {
      return;
    }

    const updateEventsData = (
      newStartDayjs: Dayjs | undefined,
      newEndDayjs: Dayjs | undefined
    ) => {
      setNewEvent((newEvent) => {
        if (!newEvent) {
          console.error('prevEvent is null, cannot update dates.');
          return null;
        }

        return {
          ...newEvent,
          dateTimeBegin: newStartDayjs,
          dateTimeEnd: newEndDayjs,
        };
      });
    };

    const fpStart = flatpickr(startTimeInput, {
      enableTime: true,
      time_24hr: true,
      dateFormat: 'd/m/y H:i',
      defaultDate: newEvent?.dateTimeBegin?.toDate(),
      maxDate: newEvent?.dateTimeEnd?.toDate(),

      onChange: (selectedDates) => {
        const newStartDate = selectedDates[0];

        if (fpEndRef.current && newStartDate) {
          fpEndRef.current.set('minDate', newStartDate);
        }

        if (newStartDate) {
          const newStartDayjs = dayjs(newStartDate);
          const currentEndDayjs = fpEndRef.current
            ? dayjs(fpEndRef.current.selectedDates[0])
            : newEvent?.dateTimeEnd; // Используем newEvent как fallback

          updateEventsData(newStartDayjs, currentEndDayjs);
        }
      },
    });

    const fpEnd = flatpickr(endTimeInput, {
      enableTime: true,
      time_24hr: true,
      dateFormat: 'd/m/y H:i',
      defaultDate: newEvent?.dateTimeEnd?.toDate(),
      minDate: newEvent?.dateTimeBegin?.toDate(),

      onChange: (selectedDates) => {
        const newEndDate = selectedDates[0];

        if (fpStartRef.current && newEndDate) {
          fpStartRef.current.set('maxDate', newEndDate);
        }

        if (newEndDate) {
          const newEndDayjs = dayjs(newEndDate);
          const currentStartDayjs = fpStartRef.current
            ? dayjs(fpStartRef.current.selectedDates[0])
            : newEvent?.dateTimeBegin; // Используем newEvent как fallback

          updateEventsData(currentStartDayjs, newEndDayjs);
        }
      },
    });

    fpStartRef.current = fpStart;
    fpEndRef.current = fpEnd;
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
  }, [newEvent, setNewEvent]);

  const setTotalPrice = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTotalPrice = e.target.value;

    setNewEvent(() => {
      if (!newEvent) {
        console.error('prevEvent is null, cannot update dates.');
        return null;
      }
      return {
        ...newEvent,
        totalPrice: Number(newTotalPrice),
      };
    });
  };

  return (
    <li className='trip-events__item'>
      <form className='event event--edit' action='' method='post'>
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
                src={`src/assets/img/icons/${newEvent?.waypointType}.png`}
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
                    onChange={setNewEventType}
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
                    onChange={setNewEventType}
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
                    onChange={setNewEventType}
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
                    onChange={setNewEventType}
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
                    onChange={setNewEventType}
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
                    onChange={setNewEventType}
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
                    onChange={setNewEventType}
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
                    onChange={setNewEventType}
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
                    onChange={setNewEventType}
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
              {newEvent?.waypointType}
            </label>
            <input
              className='event__input  event__input--destination'
              id='event-destination-1'
              type='text'
              name='event-destination'
              value={newEvent?.city}
              list='destination-list-1'
              onChange={onCityChange}
            />
            <datalist id='destination-list-1'>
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
              name='event-start-time'
              value={newEvent?.dateTimeBegin?.format('DD/MM/YY HH:mm')}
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
              name='event-end-time'
              value={newEvent?.dateTimeEnd?.format('DD/MM/YY HH:mm')}
            />
          </div>

          <div className='event__field-group  event__field-group--price'>
            <label className='event__label' htmlFor='event-price-1'>
              <span className='visually-hidden'>Price</span>€{' '}
            </label>
            <input
              className='event__input  event__input--price'
              id='event-price-1'
              type='text'
              name='event-price'
              value={newEvent?.totalPrice}
              onChange={setTotalPrice}
            />
          </div>

          <button
            className='event__save-btn  btn  btn--blue'
            type='submit'
            onClick={saveNewEventHandler}
          >
            Save
          </button>
          <button
            className='event__reset-btn'
            type='reset'
            onClick={openNewEventHandler(false)}
          >
            Cancel
          </button>
        </header>
        <section className='event__details'>
          <section className='event__section  event__section--offers'>
            {newEvent?.offers && (
              <h3 className='event__section-title  event__section-title--offers'>
                Offers
              </h3>
            )}

            <div className='event__available-offers'>
              {newEvent?.offers &&
                Object.entries(newEvent?.offers!).map(([key, offer]) => (
                  <div className='event__offer-selector'>
                    <input
                      className='event__offer-checkbox  visually-hidden'
                      id={`event-offer-${key}-1`}
                      type='checkbox'
                      name='event-offer-luggage'
                      value={offer.offer}
                      checked={
                        newEvent?.offers?.[`${offer.offer}`]?.isChecked || false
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
              {newEvent?.description}
            </p>

            {newEvent?.photos && (
              <div className='event__photos-container'>
                <div className='event__photos-tape'>
                  {newEvent?.photos.map((photo, index) => (
                    <img
                      className='event__photo'
                      key={index}
                      src={photo}
                      alt='Event photo'
                    />
                  ))}
                </div>
              </div>
            )}
          </section>
        </section>
      </form>
    </li>
  );
}
