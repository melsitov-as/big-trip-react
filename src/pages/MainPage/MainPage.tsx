import {
  useEffect,
  useMemo,
  useState,
  type JSX,
  type SetStateAction,
} from 'react';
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
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import {
  sortByDay,
  sortByEvent,
  sortByOffers,
  sortByPrice,
  sortByTimeDifference,
} from '../../utils/common';

const EVENTS_CARDS_COUNT: number = 5;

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
  const [activeFilter, setActiveFilter] = useState<string>('everything');
  const [activeSort, setActiveSort] = useState<string>('sort-day');

  const sortEvents = (e: React.ChangeEvent<HTMLInputElement>) => {
    const sortValue = e.target.value;
    let sortedEvents: SetStateAction<WaypointMock[]> = [];
    const sourceData = [...prevEventsData];

    switch (sortValue) {
      case 'sort-day':
        sortedEvents = [...prevEventsData].sort(sortByDay);
        break;

      case 'sort-event':
        sortedEvents = [...prevEventsData].sort(sortByEvent);
        break;

      case 'sort-time':
        sortedEvents = [...prevEventsData].sort(sortByTimeDifference);
        break;

      case 'sort-price':
        sortedEvents = [...prevEventsData].sort(sortByPrice);
        break;

      case 'sort-offer':
        sortedEvents = [...prevEventsData].sort(sortByOffers);
        break;
    }

    setActiveSort(sortValue);

    setEventsData(sortedEvents);
  };

  const filterEvents = (e: React.ChangeEvent<HTMLInputElement>) => {
    const filterValue = e.target.value;
    const now = dayjs();
    let filteredEvents = [];

    // Источник данных для фильтрации должен быть полным списком
    const sourceData = prevEventsData;

    // ... (Ваша логика switch, которая была исправлена ранее) ...
    switch (filterValue) {
      case 'future':
        filteredEvents = sourceData.filter((event) => {
          const eventDate = event.dateTimeBegin;
          return eventDate.isAfter(now);
        });
        break;

      case 'past':
        filteredEvents = sourceData.filter((event) => {
          const eventDate = event.dateTimeBegin;
          return eventDate.isBefore(now);
        });
        break;

      case 'everything':
        filteredEvents = sourceData;
        break;

      default:
        filteredEvents = sourceData;
        break;
    }

    // 3. ОБНОВЛЕНИЕ СОСТОЯНИЯ: Обновляем активный фильтр
    setActiveFilter(filterValue);

    // 4. Обновляем отображаемые события
    setEventsData(filteredEvents);
  };

  const onSave = (id: string | null) => {
    setOpenItemId((prevId) => (prevId === id ? '' : id));
    setEventsData(eventsData);
  };

  const onClose = (id: string | null) => {
    setOpenItemId((prevId) => (prevId === id ? '' : id));
  };

  const handleDelete = (idToRemove: string) => {
    // 1. Создаем отфильтрованный список (Новое состояние)
    const updatedEvents = prevEventsData.filter(
      (event) => event.id !== idToRemove
    );

    // 2. Обновляем prevEventsData НОВЫМ отфильтрованным списком
    setPrevEventsData(updatedEvents);

    // 3. Обновляем eventsData НОВЫМ отфильтрованным списком
    setEventsData(updatedEvents);

    // Теперь console.log также будет работать более предсказуемо,
    // если вы залогируете updatedEvents
    console.log('Удалено событие:', idToRemove);
    console.log('Новый список:', updatedEvents);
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

        // --- ИЗМЕНЕНИЕ 1: Определяем новое состояние isChecked
        const newIsChecked = !currentOffer.isChecked;

        // 2. Создаем копию offers и обновляем только одно свойство
        const updatedOffers = {
          ...event.offers, // Копируем все предложения
          [offerName]: {
            // Обновляем конкретное предложение
            ...currentOffer,
            // 3. Используем новое состояние isChecked
            isChecked: newIsChecked,
          },
        };

        // --- ИЗМЕНЕНИЕ 2: Вычисляем НОВУЮ общую цену (newTotalPrice)
        let newTotalPrice = event.totalPrice;

        if (newIsChecked) {
          // Если предложение ВКЛЮЧАЕТСЯ (было false, стало true)
          newTotalPrice = event.totalPrice + currentOffer.price;
        } else {
          // Если предложение ВЫКЛЮЧАЕТСЯ (было true, стало false)
          newTotalPrice = event.totalPrice - currentOffer.price;
        }

        // 4. Возвращаем НОВЫЙ объект события с обновленными offers И totalPrice
        return {
          ...event,
          offers: updatedOffers,
          totalPrice: newTotalPrice, // !!! Обновляем totalPrice здесь !!!
        };
      })
    );
  };

  const onDateTimeStartChange = (date: string) => {
    console.log(date);
  };

  return (
    <>
      <Header onFilterEvents={filterEvents} activeFilter={activeFilter} />
      <Sort activeSort={activeSort} onSortEvents={sortEvents} />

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
              onDateTimeStartChange={onDateTimeStartChange}
            />
          </li>
        ))}
      </ul>
    </>
  );
}
