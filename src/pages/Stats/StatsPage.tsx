import { useEffect, useRef, useState, type JSX } from 'react';
import { type WaypointMock } from '../../mock/event-mock';
import {
  Chart,
  type ChartItem,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import Header from '../../components/Header/Header';

Chart.register(
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend
);

type Counts = Record<string, number>;

const ALL_TYPES = [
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

type StatsPageProps = {
  events: WaypointMock[] | null;
};

const getInitialCounts = (): Counts =>
  ALL_TYPES.reduce((acc, type) => {
    acc[type] = 0;
    return acc;
  }, {} as Counts);

const calculateTotalCostByTypes = (events: WaypointMock[] | null): Counts => {
  const initialCosts = getInitialCounts();

  if (!events || events.length === 0) {
    return initialCosts;
  }

  const calculatedCosts = events.reduce((acc, event) => {
    const eventType = event.waypointType;
    const cost =
      typeof event.totalPrice === 'number' && event.totalPrice > 0
        ? event.totalPrice
        : 0;
    if (acc.hasOwnProperty(eventType)) {
      acc[eventType] += cost;
    }
    return acc;
  }, initialCosts);

  return calculatedCosts;
};

const calculateTotalDurationByTypes = (
  events: WaypointMock[] | null
): Counts => {
  const initialDurations = getInitialCounts();

  if (!events || events.length === 0) {
    return initialDurations;
  }

  const calculatedDurations = events.reduce((acc, event) => {
    const eventType = event.waypointType;
    const duration =
      typeof event.duration === 'number' && event.duration > 0
        ? event.duration
        : 0;
    if (acc.hasOwnProperty(eventType)) {
      acc[eventType] += duration;
    }
    return acc;
  }, initialDurations);

  return calculatedDurations;
};

export default function StatsPage({ events }: StatsPageProps): JSX.Element {
  const [typesCounts, setTypesCounts] = useState<Counts>(getInitialCounts());
  const typeChartRef = useRef<HTMLCanvasElement | null>(null);
  const typeChartInstanceRef = useRef<Chart | null>(null);
  const [costCounts, setCostCounts] = useState<Counts>(getInitialCounts());
  const moneyChartRef = useRef<HTMLCanvasElement | null>(null);
  const moneyChartInstanceRef = useRef<Chart | null>(null);

  const [durationCounts, setDurationCounts] = useState<Counts>(
    getInitialCounts()
  );
  const timeChartRef = useRef<HTMLCanvasElement | null>(null);
  const timeChartInstanceRef = useRef<Chart | null>(null);

  const countEventTypes = (events: WaypointMock[] | null): Counts => {
    const initialCounts = getInitialCounts();

    if (!events || events.length === 0) {
      return initialCounts;
    }

    const calculatedCounts = events.reduce((acc, event) => {
      const eventType = event.waypointType;

      if (acc.hasOwnProperty(eventType)) {
        acc[eventType] += 1;
      }
      return acc;
    }, initialCounts);

    return calculatedCounts;
  };

  useEffect(() => {
    const counts = countEventTypes(events);
    setTypesCounts(counts);

    const costs = calculateTotalCostByTypes(events);
    setCostCounts(costs);

    const durations = calculateTotalDurationByTypes(events);
    setDurationCounts(durations);
  }, [events]);

  useEffect(() => {
    if (!typeChartRef.current) {
      return;
    }

    const statisticCtx = typeChartRef.current.getContext('2d') as ChartItem;

    const chartData = ALL_TYPES.map((type) => typesCounts[type] || 0);

    if (typeChartInstanceRef.current) {
      typeChartInstanceRef.current.destroy();
    }

    const newChart = new Chart(statisticCtx, {
      type: 'bar',
      data: {
        labels: ALL_TYPES,
        datasets: [
          {
            label: 'Количество событий',
            data: chartData,
            borderWidth: 1,
            barThickness: 24,
            backgroundColor: '#007bff',
            hoverBackgroundColor: '#0056b3',
            borderColor: '#333',
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: 'y',
        scales: {
          y: {
            beginAtZero: true,
            ticks: { color: 'black', font: { size: 14 } },
            title: {
              display: true,
              text: 'Events types',
              color: 'black',
              font: { size: 16 },
            },
            grid: { display: false },
          },
          x: {
            ticks: { color: 'black' },
            title: { display: true, text: 'Amount', color: 'black' },
            grid: { color: '#e0e0e0' },
          },
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            titleColor: '#fff',
            bodyColor: '#fff',
          },
        },
      },
    });

    typeChartInstanceRef.current = newChart;

    return () => {
      if (typeChartInstanceRef.current) {
        typeChartInstanceRef.current.destroy();
        typeChartInstanceRef.current = null;
      }
    };
  }, [typesCounts]);

  useEffect(() => {
    if (!moneyChartRef.current) {
      return;
    }

    const statisticCtx = moneyChartRef.current.getContext('2d') as ChartItem;

    const chartData = ALL_TYPES.map((type) => costCounts[type] || 0);

    if (moneyChartInstanceRef.current) {
      moneyChartInstanceRef.current.destroy();
    }

    const newChart = new Chart(statisticCtx, {
      type: 'bar',
      data: {
        labels: ALL_TYPES,
        datasets: [
          {
            label: 'Total price',
            data: chartData,
            borderWidth: 1,
            barThickness: 24,
            backgroundColor: '#28a745', // Зеленый цвет для денег
            hoverBackgroundColor: '#1e7e34',
            borderColor: '#333',
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: 'y',
        scales: {
          y: {
            beginAtZero: true,
            ticks: { color: 'black', font: { size: 14 } },
            title: {
              display: true,
              text: 'Events types',
              color: 'black',
              font: { size: 16 },
            },
            grid: { display: false },
          },
          x: {
            ticks: { color: 'black' },
            title: {
              display: true,
              text: 'Total price (USD)',
              color: 'black',
            },
            grid: { color: '#e0e0e0' },
          },
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            titleColor: '#fff',
            bodyColor: '#fff',
            callbacks: {
              label: (context) => {
                let label = context.dataset.label || '';
                if (label) {
                  label += ': ';
                }
                if (context.parsed.x !== null) {
                  label += new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'USD',
                  }).format(context.parsed.x);
                }
                return label;
              },
            },
          },
        },
      },
    });

    moneyChartInstanceRef.current = newChart;

    return () => {
      if (moneyChartInstanceRef.current) {
        moneyChartInstanceRef.current.destroy();
        moneyChartInstanceRef.current = null;
      }
    };
  }, [costCounts]);

  useEffect(() => {
    if (!timeChartRef.current) {
      return;
    }

    const statisticCtx = timeChartRef.current.getContext('2d') as ChartItem;

    const chartData = ALL_TYPES.map((type) => durationCounts[type] || 0);

    if (timeChartInstanceRef.current) {
      timeChartInstanceRef.current.destroy();
    }

    const newChart = new Chart(statisticCtx, {
      type: 'bar',
      data: {
        labels: ALL_TYPES,
        datasets: [
          {
            label: 'Total duration (minutes)',
            data: chartData,
            borderWidth: 1,
            barThickness: 24,
            backgroundColor: '#ffc107',
            hoverBackgroundColor: '#d6aa05',
            borderColor: '#333',
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: 'y',
        scales: {
          y: {
            beginAtZero: true,
            ticks: { color: 'black', font: { size: 14 } },
            title: {
              display: true,
              text: 'Events types',
              color: 'black',
              font: { size: 16 },
            },
            grid: { display: false },
          },
          x: {
            ticks: { color: 'black' },
            title: {
              display: true,
              text: 'Total duration (minutes)',
              color: 'black',
            },
            grid: { color: '#e0e0e0' },
          },
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            titleColor: '#fff',
            bodyColor: '#fff',
            callbacks: {
              label: (context) => {
                let label = context.dataset.label || '';
                if (label) {
                  label += ': ';
                }
                if (context.parsed.x !== null) {
                  label += `${context.parsed.x} min`;
                }
                return label;
              },
            },
          },
        },
      },
    });

    timeChartInstanceRef.current = newChart;

    return () => {
      if (timeChartInstanceRef.current) {
        timeChartInstanceRef.current.destroy();
        timeChartInstanceRef.current = null;
      }
    };
  }, [durationCounts]);

  return (
    <>
      <Header
        onFilterEvents={undefined}
        // activeFilter={undefined}
        onNewEventOpen={undefined}
        route={'/stats'}
      />

      <section className='statistics'>
        <h2 className='visually-hidden'>Trip statistics</h2>

        <div className='statistics__item'>
          <canvas
            className='statistics__chart'
            id='money'
            width='900'
            ref={moneyChartRef}
          ></canvas>
        </div>

        <div className='statistics__item'>
          <canvas
            className='statistics__chart'
            id='type'
            width='900'
            ref={typeChartRef}
          ></canvas>
        </div>

        <div className='statistics__item'>
          <canvas
            className='statistics__chart'
            id='time'
            width='900'
            ref={timeChartRef}
          ></canvas>
        </div>
      </section>
    </>
  );
}
