import { useEffect, useState, type JSX } from 'react';
import Header from '../../components/Header/Header';
import Navigation from '../../components/Navigation/Navigation';
import Filter from '../../components/Filter/Filter';
import Sort from '../../components/Sort/Sort';
import _Event from '../../components/_Event/_Event';
import {
  CHECK_IN_OFFERS_LIST,
  DRIVE_OFFERS_LIST,
  FLIGHT_OFFERS_LIST,
  getEventsMockData,
  getOffersObjTemplate,
  SIGHTSEEING_OFFERS_LIST,
  TAXI_OFFERS_LIST,
  type OfferItemTemplate,
  type OffersObject,
  type WaypointMock,
  type WaypointType,
} from '../../mock/event-mock';

const EVENTS_CARDS_COUNT: number = 20;

const getEvents = (count: number) => {
  return count > 0 ? Array.from({ length: count }, getEventsMockData) : null;
};

export default function MainPage(): JSX.Element {
  const [openItemId, setOpenItemId] = useState<string | null>('');

  const [prevEventsData, setPrevEventsData] = useState<WaypointMock[]>(() => {
    // Получаем данные при первом рендере
    const initialEvents = getEvents(EVENTS_CARDS_COUNT);
    return initialEvents || [];
  });

  const [eventsData, setEventsData] = useState<WaypointMock[]>(() => {
    // Получаем данные при первом рендере
    const initialEvents = getEvents(EVENTS_CARDS_COUNT);
    return initialEvents || [];
  });

  console.log(prevEventsData);

  const onSave = (id: string | null) => {
    setOpenItemId((prevId) => (prevId === id ? '' : id));
    setEventsData(eventsData);
  };

  const onClose = (id: string | null) => {
    setOpenItemId((prevId) => (prevId === id ? '' : id));
    setEventsData(prevEventsData);
  };

  const handleDelete = (idToRemove: string) => {
    // Фильтруем текущий список, оставляя только элементы,
    // ID которых НЕ совпадает с ID удаляемого элемента.
    setEventsData((prevEvents) =>
      prevEvents.filter((event) => event.id !== idToRemove)
    );
  };

  const toggleFavorite = (idToToggle: string) => {
    setEventsData((prevEvents) =>
      prevEvents.map(
        (event) =>
          event.id === idToToggle
            ? { ...event, isFavorite: !event.isFavorite } // Инвертируем статус
            : event // Оставляем остальные элементы без изменений
      )
    );
  };

  const toggleEventType = (
    idToToggle: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    console.log(e.target.value);

    const newWaypointType = e.target.value as WaypointType;

    setEventsData((prevEvents) =>
      prevEvents.map((event) =>
        event.id === idToToggle
          ? { ...event, waypointType: newWaypointType }
          : event
      )
    );

    setEventsData((prevEvents) =>
      prevEvents.map((event) => {
        if (event.id !== idToToggle) {
          return event; // Возвращаем оригинальный объект
        }

        let newOffers: OffersObject | null = null;

        switch (event.waypointType) {
          case 'Taxi':
            newOffers = getOffersObjTemplate(TAXI_OFFERS_LIST, false);
            break;
          case 'Bus':
            newOffers = {};
            break;
          case 'Train':
            newOffers = {};
            break;
          case 'Ship':
            newOffers = {};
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
          case 'Restaurant':
            newOffers = {};
        }
        return {
          ...event, // Копируем все старые свойства
          offers: newOffers, // Перезаписываем только свойство 'offers'
        };
      })
    );
  };

  const onCityChange = (
    idToToggle: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    console.log(e.target.value);
    setEventsData((prevEvents) =>
      prevEvents.map(
        (event) =>
          event.id === idToToggle
            ? { ...event, city: e.target.value } // Инвертируем статус
            : event // Оставляем остальные элементы без изменений
      )
    );
  };

  const onOfferChange = (
    idToToggle: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const offerName = e.target.value; // Название предложения, например 'Order UBER'

    setEventsData((prevEvents) =>
      prevEvents.map((event) => {
        // 1. Находим искомое событие
        if (event.id !== idToToggle) {
          return event;
        }

        // Проверка на существование offers
        if (!event.offers) {
          return event;
        }

        // Находим текущее состояние нужного предложения
        const currentOffer = event.offers[offerName];

        // Проверка на существование конкретного предложения
        if (!currentOffer) {
          return event;
        }

        // 2. Создаем копию offers и обновляем только одно свойство
        const updatedOffers = {
          ...event.offers, // Копируем все предложения
          [offerName]: {
            // Обновляем конкретное предложение
            ...currentOffer,
            // 3. Инвертируем статус isChecked
            isChecked: !currentOffer.isChecked,
          },
        };

        // 4. Возвращаем новое событие с обновленными offers
        return {
          ...event,
          offers: updatedOffers,
        };
      })
    );
  };

  return (
    <>
      <Header />
      <Sort />

      <ul className='trip-events__list'>
        {eventsData?.map((event, _) => (
          <li className='trip-events__item' key={event.id}>
            <_Event
              id={event.id}
              eventData={event}
              isOpen={event.id === openItemId}
              onClose={onClose}
              onDelete={handleDelete}
              // 👈 Передаем функцию
              onToggleFavorite={toggleFavorite}
              // 👈 Передаем текущий статус (для отображения кнопки)
              isFavorite={event.isFavorite}
              onEventTypeChange={toggleEventType}
              prevEventsData={prevEventsData}
              setEventsData={setEventsData}
              onCityChange={onCityChange}
              onOfferChange={onOfferChange}
              onSave={onSave}
            />
          </li>
        ))}
      </ul>
    </>
  );
}
