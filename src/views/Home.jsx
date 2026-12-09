import {useUserContext} from '../hooks/contextHooks';
import {useWeather} from '../hooks/apiHooks';
import {TfiFacebook, TfiInstagram, TfiTwitter} from 'react-icons/tfi';
import {
  IoLogoTwitch,
  IoLogoPinterest,
  IoLogoXbox,
  IoLogoPlaystation,
  IoLogoWhatsapp,
} from 'react-icons/io';
// import {IoLogoWhatsapp} from 'react-icons/io5';
import {BsNintendoSwitch} from 'react-icons/bs';

const Home = () => {
  const {user} = useUserContext();
  const {weatherData} = useWeather();
  return (
    <div id="home">
      <div className="text-3xl text-black bg-amber-500 p-2">
        {user ? (
          weatherData?.current?.cloud_cover < 20 ? (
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
      <picture>
        <source
          media="(min-width: 1024px)"
          srcSet="img/ChatGPT-Image-Oct-9-2026-12_58_32-PM-1024x652.webp"
          width="1280"
          height="782"
        />
        <source
          media="(min-width: 640px)"
          srcSet="img/FoodGroupsLP_804x482.jpg"
          width="1023"
          height="582"
        />
        <source
          media="(min-width: 320px)"
          srcSet="img/illustration-of-indian-national-food-view-from-above-generative-ai-free-photo.jpg"
          width="639"
          height="380"
        />
        <img
          src="img/illustration-of-indian-national-food-view-from-above-generative-ai-free-photo.jpg"
          width="1024"
          height="652"
          alt="A picture of delicious food"
        />
      </picture>
      <p className="text-3xl text-black bg-amber-500 p-2">
        Are you hungry? Start by choosing one of our delicious foods made by
        professionals. Just pick any menu you want and we handle the rest.
      </p>
      <div className="bg-gray-900 p-2">
        <h2>Contact us or follow our media</h2>
        <div className="list-none m-0 p-0 overflow-hidden bg-gray-900 *:inline-block *:text-white *:text-center *:p-3 *:decoration-0">
          <ul className="p-4">
            <li>Mail: restaurant@mail.com</li>
            <li>Phone: 01234567</li>
            <li>Address: Leiritie, 01234 Vantaa</li>
          </ul>
          <ul className="p-4">
            <li className="flex">
              <TfiFacebook size={23} /> &nbsp; ourBestFoods123
            </li>
            <li className="flex">
              <TfiInstagram size={23} /> &nbsp; ourBestFoods123
            </li>
            <li className="flex">
              <IoLogoTwitch size={23} /> &nbsp; ourBestFoods123
            </li>
          </ul>
          <ul className="p-4">
            <li className="flex">
              <TfiTwitter size={23} /> &nbsp; Official-ourBestFoods123
            </li>
            <li className="flex">
              <IoLogoPinterest size={23} /> &nbsp; ourBestFoods123
            </li>
            <li className="flex">
              <IoLogoWhatsapp size={23} /> &nbsp; ourBestFoods123
            </li>
          </ul>
          <ul className="p-4">
            <li className="flex">
              <IoLogoPlaystation size={23} /> &nbsp; ourBestFoods123
            </li>
            <li className="flex">
              <IoLogoXbox size={23} /> &nbsp; ourBestFoods123
            </li>
            <li className="flex">
              <BsNintendoSwitch size={23} /> &nbsp; ourBestFoods123
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
export default Home;
