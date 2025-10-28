import { useEffect, useState, type JSX, type SetStateAction } from 'react';
import Header from '../../components/Header/Header';
import Sort from '../../components/Sort/Sort';
import _Event from '../../components/_Event/_Event';
import {
  CHECK_IN_OFFERS_LIST,
  DRIVE_OFFERS_LIST,
  FLIGHT_OFFERS_LIST,
  getDescription,
  getOffersObjTemplate,
  getPhotosUrlsArray,
  SENTENCES_LIST,
  SIGHTSEEING_OFFERS_LIST,
  TAXI_OFFERS_LIST,
  type OffersObject,
  type WaypointMock,
  type WaypointType,
} from '../../mock/event-mock';
import dayjs from 'dayjs';
import {
  getEventRouteCitiesTemplate,
  sortByDay,
  sortByEvent,
  sortByOffers,
  sortByPrice,
  sortByTimeDifference,
} from '../../utils/common';
import NewEvent from '../../components/NewEvent/NewEvent';
import { nanoid } from 'nanoid';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { setFilterType } from '../../store/action';

const newEventEmpty: WaypointMock = {
  id: nanoid(),
  isDateTimeBeginMock: undefined,
  isDateTimeEndMock: undefined,
  isDayAndMonthMock: undefined,
  waypointType: 'Flight',
  city: undefined,
  isOffers: false,
  offers: getOffersObjTemplate(FLIGHT_OFFERS_LIST, false),
  description: getDescription(SENTENCES_LIST),
  isPhotos: true,
  photos: getPhotosUrlsArray(true),
  dateTimeBegin: dayjs(),
  dateTimeEnd: dayjs(),
  duration: undefined,
  dateTimeDifference: undefined, // Разница в часах
  isFavorite: undefined,
  startingPrice: undefined,
  totalPrice: 0,
  iconName: undefined,
  iconChecked: undefined,
};

type MainPageProps = {
  events: WaypointMock[] | null;
};

// export default function MainPage({ events }: MainPageProps): JSX.Element {
export default function MainPage(): JSX.Element {
  const events = useAppSelector((state) => state.events);
  const activeFilterType = useAppSelector((state) => state.filterType);
  const dispatch = useAppDispatch();

  const [route, setRoute] = useState<string>('');

  const [openItemId, setOpenItemId] = useState<string | undefined>('');

  const [prevEventsData, setPrevEventsData] = useState<WaypointMock[] | null>(
    events
  );

  const [eventsData, setEventsData] = useState<WaypointMock[] | null>(events);

  // const [activeFilter, setActiveFilter] = useState<string>(activeFilterType);
  const [activeSort, setActiveSort] = useState<string>('sort-day');

  const [newEventOpened, setNewEventOpened] = useState<boolean>(false);
  const [newEvent, setNewEvent] = useState<WaypointMock | null>(newEventEmpty);

  useEffect(() => {
    const newRoute = getEventRouteCitiesTemplate(eventsData);

    setRoute(newRoute);
  }, []);

  useEffect(() => {
    if (newEventOpened) {
      setNewEvent(newEventEmpty);
    } else {
      setNewEvent(null);
    }
  }, [newEventOpened]);

  const sortEvents = (e: React.ChangeEvent<HTMLInputElement>) => {
    const sortValue = e.target.value;
    let sortedEvents: SetStateAction<WaypointMock[]> = [];
    switch (sortValue) {
      case 'sort-day':
        let dataToSort = prevEventsData ?? [];
        sortedEvents = [...dataToSort].sort(sortByDay);
        break;

      case 'sort-event':
        dataToSort = prevEventsData ?? [];
        sortedEvents = [...dataToSort].sort(sortByEvent);
        break;

      case 'sort-time':
        dataToSort = prevEventsData ?? [];
        sortedEvents = [...dataToSort].sort(sortByTimeDifference);
        break;

      case 'sort-price':
        dataToSort = prevEventsData ?? [];
        sortedEvents = [...dataToSort].sort(sortByPrice);
        break;

      case 'sort-offer':
        dataToSort = prevEventsData ?? [];
        sortedEvents = [...dataToSort].sort(sortByOffers);
        break;
    }

    setActiveSort(sortValue);

    setEventsData(sortedEvents);
  };

  // const handleFilterClick = (type: FilterType) => {
  //   dispatch(setFilterType({ filterType: type }));
  // };

  const filterEvents = (e: React.ChangeEvent<HTMLInputElement>) => {
    const filterValue = e.target.value;
    const now = dayjs();
    let filteredEvents = null;
    const sourceData = prevEventsData;

    switch (filterValue) {
      case 'future':
        filteredEvents = sourceData?.filter((event) => {
          const eventDate = event.dateTimeBegin;
          return eventDate?.isAfter(now);
        });
        break;

      case 'past':
        filteredEvents = sourceData?.filter((event) => {
          const eventDate = event.dateTimeBegin;
          return eventDate?.isBefore(now);
        });
        break;

      case 'everything':
        filteredEvents = sourceData;
        break;

      default:
        filteredEvents = sourceData;
        break;
    }
    dispatch(setFilterType({ filterType: filterValue }));

    setEventsData(filteredEvents ?? null);
  };

  const onSave = (id: string | undefined) => {
    setOpenItemId((prevId) => (prevId === id ? '' : id));
    setEventsData(eventsData);
  };

  const onClose = (id: string | undefined) => {
    setOpenItemId((prevId) => (prevId === id ? '' : id));
  };

  const handleDelete = (idToRemove: string | undefined) => {
    const updatedEvents = prevEventsData?.filter(
      (event) => event.id !== idToRemove
    );

    setPrevEventsData(updatedEvents ?? null);

    setEventsData(updatedEvents ?? null);

    console.log('Удалено событие:', idToRemove);
    console.log('Новый список:', updatedEvents);
  };

  const toggleFavorite = (idToToggle: string | undefined) => {
    setEventsData((prevEvents) => {
      if (!prevEvents) {
        return null;
      }

      if (idToToggle === undefined) {
        return prevEvents;
      }

      return prevEvents.map((event) =>
        event.id === idToToggle
          ? { ...event, isFavorite: !event.isFavorite }
          : event
      );
    });
  };

  const toggleEventType = (
    idToToggle: string | undefined,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    console.log(e.target.value);

    const newWaypointType = e.target.value as WaypointType;

    setEventsData((prevEvents) => {
      if (!prevEvents) {
        return null;
      }

      if (idToToggle === undefined) {
        return prevEvents;
      }

      return prevEvents.map((event) =>
        event.id === idToToggle
          ? { ...event, waypointType: newWaypointType }
          : event
      );
    });

    setEventsData((prevEvents) => {
      if (!prevEvents) {
        return null;
      }

      if (idToToggle === undefined) {
        return prevEvents;
      }

      return prevEvents.map((event) => {
        if (event.id !== idToToggle) {
          return event;
        }

        let newOffers: OffersObject | undefined = undefined;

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
          ...event,
          offers: newOffers,
        };
      });
    });
  };

  const onCityChange = (
    idToToggle: string | undefined,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    console.log(e.target.value);
    setEventsData((prevEvents) => {
      if (!prevEvents) {
        return null;
      }

      if (idToToggle === undefined) {
        return prevEvents;
      }

      return prevEvents.map((event) =>
        event.id === idToToggle ? { ...event, city: e.target.value } : event
      );
    });
  };

  const onOfferChange = (
    idToToggle: string | undefined,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const offerName = e.target.value;

    setEventsData((prevEvents) => {
      if (!prevEvents || idToToggle === undefined) {
        return prevEvents;
      }

      return prevEvents.map((event) => {
        if (event.id !== idToToggle) {
          return event;
        }

        if (!event.offers) {
          return event;
        }

        const currentOffer = event.offers[offerName];

        if (!currentOffer) {
          return event;
        }

        const newIsChecked = !currentOffer.isChecked;

        const updatedOffers = {
          ...event.offers,
          [offerName]: {
            ...currentOffer,
            isChecked: newIsChecked,
          },
        };

        let newTotalPrice = event.totalPrice;

        if (newIsChecked) {
          newTotalPrice = (event.totalPrice ?? 0) + currentOffer.price;
        } else {
          newTotalPrice = (event.totalPrice ?? 0) - currentOffer.price;
        }

        return {
          ...event,
          offers: updatedOffers,
          totalPrice: newTotalPrice,
        };
      });
    });
  };

  const onDateTimeStartChange = (date: string) => {
    console.log(date);
  };

  return (
    <>
      <Header
        onFilterEvents={filterEvents}
        // activeFilter={activeFilter}
        onNewEventOpen={() => setNewEventOpened(true)}
        route={route}
      />
      <Sort activeSort={activeSort} onSortEvents={sortEvents} />

      <ul className='trip-events__list'>
        {newEventOpened && (
          <NewEvent
            onNewEventOpen={setNewEventOpened}
            newEvent={newEvent}
            setNewEvent={setNewEvent}
            eventsData={eventsData}
            setEventsData={setEventsData}
          />
        )}

        {eventsData?.map((event, _) => (
          <li className='trip-events__item' key={event?.id}>
            <_Event
              id={event?.id}
              eventData={event}
              isOpen={event?.id === openItemId}
              onClose={onClose}
              onDelete={handleDelete}
              onToggleFavorite={toggleFavorite}
              isFavorite={event?.isFavorite}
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
