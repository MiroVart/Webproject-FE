import {useUserContext} from '../hooks/contextHooks';
import {useWeather} from '../hooks/apiHooks';
const Home = () => {
  const {user} = useUserContext();
  const {weatherData} = useWeather();
  return (
    <>
      <div className="text-3xl text-black bg-amber-500 p-2">
        {user ? (
          weatherData?.current?.cloud_cover > 80 ? (
            <h1>Have a sunny day, {user.name}!</h1>
          ) : weatherData?.current?.precipitation > 0.1 ? (
            <h1>It's a rainy day, {user.name}!</h1>
          ) : (
            <h1>Good day, {user.name}!</h1>
          )
        ) : (
          <h1>Welcome to our restaurant!</h1>
        )}
      </div>
      <img
        src="img/FoodGroupsLP_804x482.jpg"
        alt="A picture of delicious food"
        className="w-screen"
      />
      <p className="text-3xl text-black bg-amber-500 p-2">
        Are you hungry? Start by choosing one of our delicious foods made by
        professionals. Just pick any menu you want and we handle the rest.
      </p>
      <div className="bg-gray-900 p-2">
        <h2>Contact us or follow our media</h2>
        <div className="flex gap-3">
          <ul>
            <li>Mail: restaurant@mail.com</li>
            <li>Phone: 01234567</li>
            <li>Address: Leiritie, 01234 Vantaa</li>
          </ul>
          <ul>
            <li>Facebook: rBestFood123</li>
            <li>Instagram: ourBestFoods123</li>
          </ul>
        </div>
      </div>
    </>
  );
};
export default Home;
