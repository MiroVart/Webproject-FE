import {useState} from 'react';
import {useDishes} from '../hooks/apiHooks';
import Dish from '../components/Dish';

const days = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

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

  return (
    <div className="bg-gray-900 text-white">
      <h1 className="text-3xl text-black bg-amber-500 p-2">Available Dishes</h1>
      <div className=" p-4">
        <select
          value={selectedDay}
          onChange={(e) => setSelectedDay(e.target.value)}
          className="mb-4 rounded border border-gray-300 p-2"
        >
          <option value="all">All days</option>
          {days.map((day) => (
            <option key={day} value={day}>
              {day.toUpperCase()}
            </option>
          ))}
        </select>

        {visibleDishes.length === 0 ? (
          <p>No dishes available.</p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleDishes.map((dish) => (
              <div
                key={dish.dish_id}
                className="overflow-hidden rounded-lg border"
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
