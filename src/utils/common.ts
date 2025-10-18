import dayjs, { Dayjs } from 'dayjs';
import type { WaypointMock } from '../mock/event-mock';

interface WaypointData {
  id: number | null;
  waypointType: string;
  city: string;
  dateTimeBegin: Dayjs;
  dateTimeEnd: Dayjs;
  dateTimeDifference: number;
  startingPrice: number;
  totalPrice: number;
  offers: Record<string, unknown> | null;
}

export const CSS_SELECTOR_EVENT_FAVORITE_ACTIVE: string =
  'event__favorite-btn--active';

/**
 * Возвращает значение, если флаг истинен, иначе пустую строку.
 * @param flag Флаг для проверки.
 * @param value Значение для возврата.
 * @returns Строка.
 */
const getStringOrEmpty = (flag: boolean, value: string): string =>
  flag ? value : '';

/**
 * Получает CSS-селектор для активного избранного элемента.
 * @param flag Флаг состояния избранного.
 * @returns Строка с селектором или пустая строка.
 */
export const getEventFavoriteSelector = (flag: boolean): string =>
  getStringOrEmpty(flag, CSS_SELECTOR_EVENT_FAVORITE_ACTIVE);

/**
 * Проверяет, является ли нажатая клавиша клавишей Escape.
 * @param evt Событие клавиатуры (или любой объект с полем key).
 * @returns true, если нажата Esc.
 */
export const isEscKey = (evt: { key: string }): boolean =>
  evt.key === 'Escape' || evt.key === 'esc';

/**
 * Генерирует случайное целое число в диапазоне [min, max].
 * @param a Нижняя или верхняя граница.
 * @param b Нижняя или верхняя граница.
 * @returns Случайное целое число.
 */
export const getRandomPositiveInteger = (a: number, b: number): number => {
  const lower: number = Math.ceil(Math.min(Math.abs(a), Math.abs(b)));
  const upper: number = Math.floor(Math.max(Math.abs(a), Math.abs(b)));
  const result: number = Math.random() * (upper - lower + 1) + lower;
  return Math.floor(result);
};

// --- Функции для форматирования HTML и данных ---

const HTML_CITY_TEMPLATE_SUFFIX: string = '-';
const HTML_ROUTE_SUFFIX_LENGTH: number = 1; // Длина ' &mdash; ' (включая пробел в начале)

/**
 * Генерирует HTML-шаблон города с разделителем.
 * @param city Название города.
 * @returns HTML-строка.
 */
export const getHTMLPointCityTemplate = (city: string | undefined): string =>
  `${city}${HTML_CITY_TEMPLATE_SUFFIX}`;

/**
 * Генерирует HTML-шаблон маршрута из списка путевых точек, исключая дубликаты.
 * @param waypointsData Массив данных путевых точек.
 * @returns HTML-строка с городами маршрута.
 */
export const getEventRouteCitiesTemplate = (
  waypointsData: WaypointMock[] | null
): string => {
  let route = ''; // 1. Проверяем, существует ли массив (если он null, возвращаем пустую строку)

  if (!waypointsData) {
    return '';
  }

  for (let i = 0; i < waypointsData.length; i++) {
    const currentWaypoint = waypointsData[i];
    const previousWaypoint = i > 0 ? waypointsData[i - 1] : null;

    // 3. Пропускаем, если текущий город совпадает с предыдущим
    if (
      previousWaypoint &&
      getHTMLPointCityTemplate(currentWaypoint?.city) ===
        getHTMLPointCityTemplate(previousWaypoint.city)
    ) {
      continue;
    }

    const cityTemplate = getHTMLPointCityTemplate(currentWaypoint?.city);
    route += cityTemplate;
  }

  return route.slice(0, -HTML_ROUTE_SUFFIX_LENGTH);
};

/**
 * Генерирует HTML-шаблон дат начала и конца события.
 * @param waypointsData Массив данных путевых точек.
 * @returns HTML-строка с датами.
 */
export const getEventDatesTemplate = (
  waypointsData: WaypointData[]
): string => {
  if (waypointsData.length === 0) {
    return '';
  }

  const dateBeginDayJs: Dayjs = waypointsData[0].dateTimeBegin;
  const dateEndDayJs: Dayjs =
    waypointsData[waypointsData.length - 1].dateTimeEnd;

  const dateBeginMonth: string = dateBeginDayJs.format('MMM');
  const dateEndMonth: string = dateEndDayJs.format('MMM');

  let dateBegin: string;
  let dateEnd: string;

  if (dateBeginMonth === dateEndMonth) {
    dateBegin = dateBeginDayJs.format('MMM DD').toUpperCase();
    dateEnd = dateEndDayJs.format('DD').toUpperCase();
  } else {
    dateBegin = dateBeginDayJs.format('MMM DD').toUpperCase();
    dateEnd = dateEndDayJs.format('MMM DD').toUpperCase();
  }

  return `${dateBegin} &nbsp;&mdash;&nbsp; ${dateEnd}`;
};

/**
 * Рассчитывает общую стоимость всех путевых точек.
 * @param waypointsData Массив данных путевых точек.
 * @returns Общая стоимость.
 */
export const getTotalPrice = (waypointsData: WaypointData[]): number => {
  let eventTotalPrice: number = 0;

  for (let i = 0; i < waypointsData.length; i++) {
    eventTotalPrice += waypointsData[i].totalPrice;
  }

  return eventTotalPrice;
};

/**
 * Обновляет элемент в массиве по его id.
 * @param items Массив элементов.
 * @param update Обновленный элемент.
 * @returns Новый массив с обновленным элементом.
 */
export const updateItem = <T extends { id: number | null }>(
  items: T[],
  update: T
): T[] => {
  const index = items.findIndex((item) => item.id === update.id);

  if (index === -1) {
    return items;
  }

  return [...items.slice(0, index), update, ...items.slice(index + 1)];
};

/**
 * Устанавливает поле id каждого элемента равным его индексу в массиве.
 * ВНИМАНИЕ: Мутирует исходный массив и его элементы.
 * @param waypointsData Массив данных путевых точек.
 * @returns Мутированный массив путевых точек.
 */
export const setWaypointsIndexes = (
  waypointsData: WaypointData[]
): WaypointData[] =>
  waypointsData.map((element, index) => {
    element.id = index; // Мутация: присваиваем id
    return element;
  });

// --- Функции для сортировки (Компараторы) ---

/**
 * Сортировка по дате начала (по убыванию: более поздняя дата идет первой).
 * @returns Результат сравнения для Array.sort.
 */
export const sortByDay = (
  waypointA: WaypointMock,
  waypointB: WaypointMock
): number =>
  dayjs(waypointB.dateTimeBegin).diff(dayjs(waypointA.dateTimeBegin));

/**
 * Сортировка по типу события (по алфавиту Z-A).
 * @returns Результат сравнения для Array.sort.
 */
export const sortByEvent = (
  waypointA: WaypointMock,
  waypointB: WaypointMock
): number => {
  const a: string | undefined = waypointA.waypointType?.[0];
  const b: string | undefined = waypointB.waypointType?.[0];

  if (!a || !b) {
    return 0;
  }

  if (a.toLowerCase() < b.toLowerCase()) {
    return -1;
  }
  if (a.toLowerCase() > b.toLowerCase()) {
    return 1;
  }
  return 0;
};

/**
 * Сортировка по продолжительности (по убыванию).
 * @returns Результат сравнения для Array.sort.
 */
export const sortByTimeDifference = (
  waypointA: WaypointMock,
  waypointB: WaypointMock
): number => {
  // Используем 0, если duration равно null или undefined
  const durationA = waypointA.duration ?? 0;
  const durationB = waypointB.duration ?? 0; // Сортировка по возрастанию (A-Z) или убыванию (Z-A)

  if (durationA < durationB) {
    return 1; // waypointA (меньшее значение) идет после waypointB (большее значение) -> УБЫВАЮЩАЯ
  }
  if (durationA > durationB) {
    return -1; // waypointA (большее значение) идет перед waypointB (меньшее значение) -> УБЫВАЮЩАЯ
  }
  return 0;
};

/**
 * Сортировка по начальной цене (по убыванию).
 * @returns Результат сравнения для Array.sort.
 */
export const sortByPrice = (
  waypointA: WaypointMock,
  waypointB: WaypointMock
): number => {
  const durationA = waypointA.duration ?? 0;
  const durationB = waypointB.duration ?? 0;
  return durationB - durationA;
};

/**
 * Сортировка по количеству офферов (по убыванию).
 * @returns Результат сравнения для Array.sort.
 */
export const sortByOffers = (
  waypointA: WaypointMock,
  waypointB: WaypointMock
): number => {
  // Безопасное получение длины объекта offers
  const lengthA: number = Object.keys(waypointA.offers ?? {}).length;
  const lengthB: number = Object.keys(waypointB.offers ?? {}).length;

  // Сортировка по убыванию
  if (lengthA < lengthB) {
    return 1;
  }
  if (lengthA > lengthB) {
    return -1;
  }
  return 0;
};

/**
 * Сортировка по id (по убыванию). Использует оператор ?? для безопасной работы с null.
 * @returns Результат сравнения для Array.sort.
 */
export const sortById = (
  waypointA: WaypointData,
  waypointB: WaypointData
): number => (waypointB.id ?? 0) - (waypointA.id ?? 0);
