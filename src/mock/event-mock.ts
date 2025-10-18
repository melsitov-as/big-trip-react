import dayjs, { Dayjs } from 'dayjs';
import { nanoid } from 'nanoid';
import { getRandomPositiveInteger } from '../utils/common.ts';

export type WaypointType =
  | 'Taxi'
  | 'Bus'
  | 'Train'
  | 'Ship'
  | 'Drive'
  | 'Flight'
  | 'Check-in'
  | 'Sightseeing'
  | 'Restaurant';

export type OfferItemTemplate = [string, number];

export interface Offer {
  id: string;
  isChecked: boolean;
  offer: string;
  price: number;
}

export type OffersObject = Record<string, Offer>;

export interface WaypointMock {
  id: string | undefined;
  isDateTimeBeginMock: boolean | undefined;
  isDateTimeEndMock: boolean | undefined;
  isDayAndMonthMock: boolean | undefined;
  waypointType: WaypointType;
  city: string | undefined;
  isOffers: boolean | undefined;
  offers: OffersObject | undefined;
  description: string | undefined;
  isPhotos: boolean | undefined;
  photos: string[] | undefined;
  dateTimeBegin: Dayjs | undefined;
  dateTimeEnd: Dayjs | undefined;
  duration: number | undefined;
  dateTimeDifference: string | undefined;
  isFavorite: boolean | undefined;
  startingPrice: number | undefined;
  totalPrice: number | undefined;
  iconName: string | undefined;
  iconChecked: Record<string, string> | undefined;
}

type IconCheckedState = Record<string, string>;
type CheckedIconName =
  | 'taxi'
  | 'bus'
  | 'train'
  | 'ship'
  | 'drive'
  | 'flight'
  | 'check-in'
  | 'sightseeing'
  | 'restaurant';

const LAST_YEAR: number = 365;
const LAST_YEAR_IN_MINUTES: number = 525600;
const FIVE_DAYS_IN_MINUTES: number = 7200;
const ONE_DAY_IN_MINUTES: number = 1440;

export const flag: Record<'MOCK' | 'EDIT_FORM_UPDATE', string> = {
  MOCK: 'mock',
  EDIT_FORM_UPDATE: 'edit_form_update',
};

export const WAYPOINTS_LIST: WaypointType[] = [
  'Taxi',
  'Bus',
  'Train',
  'Ship',
  'Drive',
  'Flight',
  'Check-in',
  'Sightseeing',
  'Restaurant',
];

const CITIES_LIST: string[] = ['Amsterdam', 'Chamonix', 'Geneva'];

export const SENTENCES_LIST: string[] = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. ',
  'Cras aliquet varius magna, non porta ligula feugiat eget. ',
  'Fusce tristique felis at fermentum pharetra. ',
  'Aliquam id orci ut lectus varius viverra. ',
  'Nullam nunc ex, convallis sed finibus eget, sollicitudin eget ante. ',
  'Phasellus eros mauris, condimentum sed nibh vitae, sodales efficitur ipsum. ',
  'Sed blandit, eros vel aliquam faucibus, purus ex euismod diam, eu luctus nunc ante ut dui. ',
  'Sed sed nisi sed augue convallis suscipit in sed felis. ',
  'Aliquam erat volutpat. ',
  'Nunc fermentum tortor ac porta dapibus. ',
  'In rutrum ac purus sit amet tempus. ',
];

export const TAXI_OFFERS_LIST: OfferItemTemplate[] = [['Order Uber', 20]];

export const DRIVE_OFFERS_LIST: OfferItemTemplate[] = [['Rent a car', 200]];

export const FLIGHT_OFFERS_LIST: OfferItemTemplate[] = [
  ['Add luggage', 30],
  ['Switch to comfort', 100],
  ['Add meal', 15],
  ['Choose seats', 5],
  ['Travel train', 40],
];

export const CHECK_IN_OFFERS_LIST: OfferItemTemplate[] = [
  ['Add breakfast', 50],
];

export const SIGHTSEEING_OFFERS_LIST: OfferItemTemplate[] = [
  ['Book tickets', 40],
  ['Lunch in city', 30],
];

const shortMonths: Record<string, string> = {
  JAN: 'JAN',
  FEB: 'FEB',
  MAR: 'MAR',
  APR: 'APR',
  MAY: 'MAY',
  JUN: 'JUN',
  JUL: 'JUL',
  AVG: 'AVG',
  SEP: 'SEP',
  OKT: 'OKT',
  NOV: 'NOV',
  DEC: 'DEC',
};

/**
 * Генерирует случайный элемент в массиве.
 * @param data Входной массив.
 * @returns Случайный элемент из массива.
 */
export const getRandomItem = <T>(data: T[]): T =>
  data[getRandomPositiveInteger(0, data.length - 1)];

/**
 * Генерирует массив случайной длины из начала исходного массива.
 * @param array Входной массив.
 * @returns Часть массива.
 */
const getRandomArray = <T>(array: T[]): T[] =>
  array.slice(0, getRandomPositiveInteger(1, array.length));

/**
 * Генерирует описание из случайного набора предложений.
 * @param data Массив предложений.
 * @returns Сгенерированное описание.
 */
export const getDescription = (data: string[]): string =>
  getRandomArray(data).join(' ');

/**
 * Генерирует URL-адрес фотографии.
 * @param _number Неиспользуемый аргумент (нужен для совместимости с Array.from).
 * @returns URL фотографии.
 */
const getPhotoUrl = (_number: number): string =>
  `http://picsum.photos/248/152?r=${getRandomPositiveInteger(0, 20)}`;

/**
 * Генерирует массив URL-адресов фотографий или null.
 * @param isPhotos Флаг, указывающий, нужно ли генерировать фото.
 * @returns Массив URL или null.
 */
export const getPhotosUrlsArray = (isPhotos: boolean): string[] | undefined =>
  isPhotos
    ? Array.from({ length: getRandomPositiveInteger(0, 20) }, getPhotoUrl)
    : undefined;

/**
 * Генерирует случайный булевый флаг.
 * @returns true или false.
 */
export const getRandomFlag = (): boolean =>
  Boolean(getRandomPositiveInteger(0, 1));

/**
 * Генерирует случайное количество минут в пределах интервала, может быть отрицательным.
 * @param interval Максимальный интервал в минутах.
 * @returns Случайное количество минут (положительное или отрицательное).
 */
const getRandomYears = (interval: number): number =>
  getRandomFlag()
    ? getRandomPositiveInteger(1, interval)
    : -getRandomPositiveInteger(1, interval);

/**
 * Генерирует дату в прошлом в пределах интервала.
 * @param interval Максимальный интервал в минутах.
 * @returns Объект Dayjs.
 */
const getPastDate = (interval: number): Dayjs =>
  dayjs().add(getRandomYears(interval), 'minute');

/**
 * Генерирует начальную дату.
 * @returns Объект Dayjs.
 */
const getDateTimeBegin = (): Dayjs => getPastDate(LAST_YEAR_IN_MINUTES);

/**
 * Генерирует конечную дату.
 * @param timeData Начальная дата (Dayjs).
 * @returns Объект Dayjs.
 */
const getDateTimeEnd = (timeData: Dayjs): Dayjs =>
  dayjs(timeData).add(
    getRandomPositiveInteger(1, ONE_DAY_IN_MINUTES),
    'minute'
  );

function formatDuration(dateTimeEnd: Dayjs, dateTimeBegin: Dayjs): string {
  const totalMinutes: number = dateTimeEnd.diff(dateTimeBegin, 'minute');
  if (totalMinutes <= 0) {
    return '0m';
  }

  const hours: number = Math.floor(totalMinutes / 60);
  const minutes: number = totalMinutes % 60;

  let result: string = '';

  if (hours > 0) {
    result += `${hours}h`;
  }

  if (minutes > 0) {
    if (result.length > 0) {
      result += ' ';
    }
    result += `${minutes}m`;
  }

  return result.trim();
}

/**
 * Генерирует шаблон объекта офферов.
 * @param array Массив офферов [[Название, Цена]].
 * @param callback Функция для определения, отмечен ли оффер.
 * @returns Объект OffersObject.
 */

export const getOffersObjTemplate = (
  array: OfferItemTemplate[],
  callbackOrBoolean: (() => boolean) | boolean
): OffersObject | undefined => {
  if (array === null || array === undefined) {
    return undefined;
  }

  let isCheckedValue: boolean;

  if (typeof callbackOrBoolean === 'function') {
    isCheckedValue = callbackOrBoolean();
  } else {
    isCheckedValue = callbackOrBoolean;
  }

  const obj: OffersObject = {};

  array.forEach((item) => {
    const offerName = item[0];
    const offerPrice = item[1];
    obj[offerName] = {
      id: nanoid(),
      isChecked: isCheckedValue,
      offer: offerName,
      price: offerPrice,
    };
  });

  return obj;
};

/**
 * Генерирует полный или пустой (неотмеченный) мок офферов.
 * @param array Массив офферов.
 * @param flagData Флаг режима генерации.
 * @returns Объект OffersObject или null.
 */
export const getOffersMockFullOrEmpty = (
  array: OfferItemTemplate[],
  flagData: string
): OffersObject | undefined => {
  if (flagData === flag.MOCK) {
    return getOffersObjTemplate(array, getRandomFlag);
  }

  if (flagData === flag.EDIT_FORM_UPDATE) {
    return getOffersObjTemplate(array, () => false);
  }

  return undefined;
};

/**
 * Получает офферы в зависимости от типа путевой точки.
 * @param waypointType Тип путевой точки.
 * @param flagData Флаг режима генерации.
 * @returns Объект OffersObject или null.
 */
export const getOffers = (
  waypointType: WaypointType,
  flagData: string
): OffersObject | undefined => {
  switch (waypointType) {
    case 'Taxi':
      return getOffersMockFullOrEmpty(TAXI_OFFERS_LIST, flagData);
    case 'Drive':
      return getOffersMockFullOrEmpty(DRIVE_OFFERS_LIST, flagData);
    case 'Flight':
      return getOffersMockFullOrEmpty(FLIGHT_OFFERS_LIST, flagData);
    case 'Check-in':
      return getOffersMockFullOrEmpty(CHECK_IN_OFFERS_LIST, flagData);
    case 'Sightseeing':
      return getOffersMockFullOrEmpty(SIGHTSEEING_OFFERS_LIST, flagData);

    default:
      return undefined;
  }
};

/**
 * Получает отформатированные день и месяц из объекта Waypoint.
 * @param data Объект с начальной датой Dayjs.
 * @returns Объект с днем (днями недели в Day.js) и месяцем.
 */
export const getWaypointFormattedDate = (data: {
  dateTimeBegin: Dayjs;
}): { day: number; month: number } => {
  return {
    // day() в Day.js возвращает день недели (0-6).
    // Если вам нужен день месяца, используйте .date()
    day: data.dateTimeBegin.day(),
    month: data.dateTimeBegin.month(),
  };
};

/**
 * Приводит название иконки к нижнему регистру.
 * @param dataIconName Название иконки.
 * @returns Название в нижнем регистре.
 */
const getIconName = (dataIconName: WaypointType): string =>
  dataIconName.toLowerCase();
let isIconsChecked: IconCheckedState = {
  isTaxiChecked: '',
  isBusChecked: '',
  isTrainChecked: '',
  isShipChecked: '',
  isDriveChecked: '',
  isFlightChecked: '',
  isCheckInChecked: '',
  isSightseeingChecked: '',
  isRestaurantChecked: '',
};

/**
 * Отмечает выбранную иконку.
 * Внимание: Эта функция мутирует переданный объект `isIconsChecked`,
 * что не является хорошей практикой в чистом коде.
 * @param dataIconName Название иконки в нижнем регистре.
 * @param currentIconsChecked Объект с флагами отмеченных иконок.
 * @returns Обновленный (мутированный) объект с флагами.
 */
const getIconChecked = (
  dataIconName: string,
  currentIconsChecked: IconCheckedState
): IconCheckedState => {
  // Копируем объект для чистоты, если не требуется мутация глобальной переменной
  const newIconsChecked = { ...currentIconsChecked };

  switch (dataIconName as CheckedIconName) {
    case 'taxi':
      newIconsChecked['isTaxiChecked'] = 'checked';
      break;
    case 'bus':
      newIconsChecked['isBusChecked'] = 'checked';
      break;
    case 'train':
      newIconsChecked['isTrainChecked'] = 'checked';
      break;
    case 'ship':
      newIconsChecked['isShipChecked'] = 'checked';
      break;
    case 'drive':
      newIconsChecked['isDriveChecked'] = 'checked';
      break;
    case 'flight':
      newIconsChecked['isFlightChecked'] = 'checked';
      break;
    case 'check-in':
      newIconsChecked['isCheckInChecked'] = 'checked';
      break;
    case 'sightseeing':
      newIconsChecked['isSightseeingChecked'] = 'checked';
      break;
    case 'restaurant':
      newIconsChecked['isRestaurantChecked'] = 'checked';
      break;
    default:
      break;
  }

  return newIconsChecked;
};

/**
 * Рассчитывает общую стоимость с учетом цен офферов.
 * @param offers Объект с офферами.
 * @param price Начальная цена.
 * @returns Общая цена.
 */
const getTotalPrice = (
  offers: OffersObject | undefined,
  price: number
): number => {
  let totalPrice = price;

  if (offers) {
    // В вашем оригинальном коде не было проверки offers[key].isChecked,
    // то есть добавлялась цена ВСЕХ офферов. Сохраняем это поведение:
    for (const key in offers) {
      totalPrice += offers[key].price;
    }
  }

  return totalPrice;
};

/**
 * Генерирует один объект макетных данных путевой точки.
 * @returns Объект WaypointMock.
 */
export const getEventsMockData = (): WaypointMock => {
  const waypointType: WaypointType = getRandomItem(WAYPOINTS_LIST);
  const description: string = getDescription(SENTENCES_LIST);
  const isPhotos: boolean = getRandomFlag();
  const photos: string[] | undefined = getPhotosUrlsArray(isPhotos);
  const startingPrice: number = getRandomPositiveInteger(100, 1000);
  const offers: OffersObject | undefined = getOffers(waypointType, flag.MOCK);

  const dateTimeBegin: Dayjs = getDateTimeBegin();
  const dateTimeEnd: Dayjs = getDateTimeEnd(dateTimeBegin);
  const iconName: string = getIconName(waypointType);

  const totalPrice: number = getTotalPrice(offers, startingPrice);

  const isOffers: boolean = Boolean(offers);

  return {
    id: nanoid(),
    isDateTimeBeginMock: true,
    isDateTimeEndMock: true,
    isDayAndMonthMock: true,
    waypointType: waypointType,
    city: getRandomItem(CITIES_LIST),
    isOffers: isOffers,
    offers: offers,
    description: description,
    isPhotos: isPhotos,
    photos: photos,
    dateTimeBegin: dateTimeBegin,
    dateTimeEnd: dateTimeEnd,
    duration: dateTimeEnd.diff(dateTimeBegin, 'minute'),
    dateTimeDifference: formatDuration(dateTimeEnd, dateTimeBegin),
    isFavorite: getRandomFlag(),
    startingPrice: startingPrice,
    totalPrice: totalPrice,
    iconName: iconName,
    iconChecked: getIconChecked(iconName, isIconsChecked),
  };
};
