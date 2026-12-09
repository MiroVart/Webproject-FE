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
import {BsNintendoSwitch} from 'react-icons/bs';

const contactInfo = [
  {label: 'Mail:', value: 'restaurant@mail.com'},
  {label: 'Phone:', value: '01234567'},
  {label: 'Address:', value: 'Leiritie, 01234 Vantaa'},
];

const socialGroups = [
  [
    {Icon: TfiFacebook, name: 'ourBestFoods123'},
    {Icon: TfiInstagram, name: 'ourBestFoods123'},
    {Icon: IoLogoTwitch, name: 'ourBestFoods123'},
  ],
  [
    {Icon: TfiTwitter, name: 'Official-ourBestFoods123'},
    {Icon: IoLogoPinterest, name: 'ourBestFoods123'},
    {Icon: IoLogoWhatsapp, name: 'ourBestFoods123'},
  ],
  [
    {Icon: IoLogoPlaystation, name: 'ourBestFoods123'},
    {Icon: IoLogoXbox, name: 'ourBestFoods123'},
    {Icon: BsNintendoSwitch, name: 'ourBestFoods123'},
  ],
];

const Home = () => {
  const {user} = useUserContext();
  const {weatherData} = useWeather();

  const getGreeting = () => {
    if (!user) return `Welcome to our restaurant!`;
    if (weatherData?.current?.cloud_cover < 20) {
      return `Have a sunny day, ${user.name}!`;
    }
    if (weatherData?.current?.precipitation > 0.1) {
      return `Its a rainy day, ${user.name}!`;
    }
    return `Good day, ${user.name}!`;
  };

  return (
    <div id="home" className="bg-gray-900">
      <div className="text-black bg-amber-500 py-4">
        <h1 className="mx-auto max-w-6xl text-2xl font-bold md:text-4xl text-center">
          {getGreeting()}
        </h1>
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
          className="mx-auto"
          src="img/illustration-of-indian-national-food-view-from-above-generative-ai-free-photo.jpg"
          width="1024"
          height="652"
          alt="A picture of delicious food"
        />
      </picture>

      <div className="bg-amber-500 px-4 py-8 text-black">
        <p className="mx-auto max-w-3xl text-center text-xl md:text-2xl">
          Are you hungry? Start by choosing one of our delicious foods made by
          professionals. Just pick any menu you want and we handle the rest.
        </p>
      </div>
      <div className="bg-gray-900 px-4 py-10 text-white">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-6 text-2xl font-semibold">
            Contact us or follow our media
          </h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <ul className="space-y-3">
              {contactInfo.map(({label, value}) => (
                <li key={label}>
                  <span className="font-semibold text-amber-500">{label}</span>{' '}
                  {value}
                </li>
              ))}
            </ul>
            {socialGroups.map((group, i) => (
              <ul key={i} className="space-y-3">
                {group.map(({Icon, name}, j) => (
                  <li key={j} className="flex items-center gap-3">
                    <Icon size={23} className="shrink-0" />
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default Home;
