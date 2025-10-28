import { createReducer } from '@reduxjs/toolkit';
import { getEventsMockData, type WaypointMock } from '../mock/event-mock';
import { EVENTS_CARDS_COUNT } from '../App';
import { setFilterType } from './action';

export type InitialStateType = {
  filterType: string;
  events: WaypointMock[] | null;
};

const getEvents = (count: number): WaypointMock[] | null => {
  return count > 0 ? Array.from({ length: count }, getEventsMockData) : null;
};

const initialState: InitialStateType = {
  filterType: 'everything',
  events: getEvents(EVENTS_CARDS_COUNT),
};

export const reducer = createReducer(initialState, (builder) => {
  builder.addCase(setFilterType, (state, action) => {
    const newFilterType = action.payload.filterType;

    console.log(newFilterType);

    state.filterType = newFilterType;
  });
});
