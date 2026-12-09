import {useState} from 'react';
import {useDishes} from '../hooks/apiHooks';
import Dish from '../components/Dish';

const days = [
  {value: 'mon', label: 'Mon'},
  {value: 'tue', label: 'Tue'},
  {value: 'wed', label: 'Wed'},
  {value: 'thu', label: 'Thu'},
  {value: 'fri', label: 'Fri'},
  {value: 'sat', label: 'Sat'},
  {value: 'sun', label: 'Sun'},
];

const Dishes = () => {
  const {dishesArray} = useDishes();
  const today = new Date()
    .toLocaleDateString('en-US', {weekday: 'short'})
    .toLowerCase();
  const [selectedDay, setSelectedDay] = useState(today);

  const visibleDishes = dishesArray.filter((dish) => {
    const matchesDay =
      selectedDay === 'all' ||
      String(dish.weekday).toLowerCase().slice(0, 3) === selectedDay;
    return matchesDay && dish.available !== 0 && dish.available !== false;
  });

  const buttonClass = (active) =>
    'rounded-full px-4 py-2 font-semibold transition ' +
    (active
      ? 'bg-amber-500 text-black'
      : 'bg-gray-800 text-white hover:bg-gray-700');

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="bg-amber-500 px-4 py-6 text-black">
        <h1 className="mx-auto max-w-6xl text-3xl font-bold md:text-4xl text-center">
          Available Dishes
        </h1>
      </div>

      <div className="mx-auto max-w-6xl p-4">
        <div className="mb-6 flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedDay('all')}
            className={buttonClass(selectedDay === 'all')}
          >
            All days
          </button>
          {days.map(({value, label}) => (
            <button
              key={value}
              onClick={() => setSelectedDay(value)}
              className={buttonClass(selectedDay === value)}
            >
              {label}
              {value === today && ' (today)'}
            </button>
          ))}
        </div>

        {visibleDishes.length === 0 ? (
          <div className="py-10 text-center">
            <p className="mb-4 text-lg">No dishes available.</p>
            {selectedDay !== 'all' && (
              <button
                onClick={() => setSelectedDay('all')}
                className="rounded bg-amber-500 px-4 py-2 font-semibold text-black hover:bg-amber-400"
              >
                Show all days
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleDishes.map((dish) => (
              <div
                key={dish.dish_id}
                className="overflow-hidden rounded-lg border border-gray-700 bg-gray-800 shadow-md transition hover:border-amber.500"
              >
                <Dish dish={dish} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dishes;
