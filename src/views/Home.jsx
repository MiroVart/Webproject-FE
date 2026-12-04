import {TfiFacebook, TfiInstagram, TfiTwitter} from 'react-icons/tfi';
import {IoLogoTwitch} from 'react-icons/io';

const Home = () => {
  return (
    <>
      <img
        src="img/FoodGroupsLP_804x482.jpg"
        alt="A picture of delicious food"
        className="w-screen"
      />
      <p className="text-3xl bg-amber-500 p-2">
        Are you hungry? Start by choosing one of our delicious foods made by
        professionals. Just pick any menu you want and we handle the rest.
      </p>
      <div className="bg-black p-2">
        <h2>Contact us or follow our media</h2>
        <div className="flex gap-3">
          <ul>
            <li>Mail: restaurant@mail.com</li>
            <li>Phone: 01234567</li>
            <li>Address: Kivikatu 1 A, 01234 Helsinki</li>
          </ul>
          <ul>
            <li className="flex">
              <TfiFacebook size={23} /> &nbsp; ourBestFood123
            </li>
            <li className="flex">
              <TfiInstagram size={23} /> &nbsp; ourBestFoods123
            </li>
            <li className="flex">
              <IoLogoTwitch size={23} /> &nbsp; ourBestFoods123
            </li>
            <li className="flex">
              <TfiTwitter size={23} /> &nbsp; ourBestFoods123
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};
export default Home;
