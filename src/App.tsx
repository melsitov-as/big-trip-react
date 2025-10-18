import { BrowserRouter, Route, Routes } from 'react-router-dom';

import MainPage from './pages/MainPage/MainPage';
import StatsPage from './pages/Stats/StatsPage';

import { getEventsMockData, type WaypointMock } from './mock/event-mock';

import './style.css';

const EVENTS_CARDS_COUNT: number = 5;

const generateMockEvents = (count: number): WaypointMock[] | null => {
  return count > 0 ? Array.from({ length: count }, getEventsMockData) : null;
};

const events: WaypointMock[] | null = generateMockEvents(EVENTS_CARDS_COUNT);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<MainPage events={events} />} />
        <Route path='/stats' element={<StatsPage events={events} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
