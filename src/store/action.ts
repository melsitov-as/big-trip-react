import { createAction } from '@reduxjs/toolkit';

interface ISetFilterPayload {
  filterType: string;
}

export const setFilterType = createAction<ISetFilterPayload>(
  'filter/setFilterType'
);
