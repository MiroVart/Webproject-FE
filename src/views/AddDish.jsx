import {useState} from 'react';
import {useNavigate} from 'react-router';
import useForm from '../hooks/formHooks';
import {useDishes} from '../hooks/apiHooks';

const AddDish = () => {
  const [file, setFile] = useState(null);
  //const {postFile} = useFile();
  const {postDish} = useDishes();
  const navigate = useNavigate();

  const initValues = {
    dish_name_en: '',
    dish_name_fi: '',
    type: '',
    weekday: '',
    price: '',
    calories: 0,
    carbs: 0,
    fat: 0,
    saturated_fat: 0,
    protein: 0,
    fiber: 0,
    allergens_en: '-',
    allergens_fi: '-',
    description_en: '-',
    description_fi: '-',
    available: 1,
  };

  const doAdd = async (formData) => {
    const token = localStorage.getItem('token');
    try {
      //const fileResponse = await postFile(file, token);
      //console.log('Fileresponse ', fileResponse);
      const dishResponse = await postDish(file, formData, token);
      console.log('DishResponse ', dishResponse);
      navigate('/');
    } catch (e) {
      console.log(e.message);
    }
  };

  const handleFileChange = (evt) => {
    if (evt.target.files) {
      console.log(evt.target.files[0]);
      setFile(evt.target.files[0]);
    }
  };

  const {handleSubmit, handleInputChange, inputs} = useForm(doAdd, initValues);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="text-3xl text-black bg-amber-500 p-2">
        <h1>Add new dish</h1>
      </div>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="dish_name_en">Dish name (en) *</label>
          <input
            name="dish_name_en"
            type="text"
            id="dish_name_en"
            required
            onChange={handleInputChange}
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="dish_name_fi">Dish name (fi) *</label>
          <input
            name="dish_name_fi"
            type="text"
            id="dish_name_fi"
            required
            onChange={handleInputChange}
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="description_en">Description (en)</label>
          <textarea
            name="description_en"
            rows={5}
            id="description_en"
            onChange={handleInputChange}
            className="bg-white text-black"
          ></textarea>
        </div>
        <div>
          <label htmlFor="description_fi">Description (fi)</label>
          <textarea
            name="description_fi"
            rows={5}
            id="description_fi"
            onChange={handleInputChange}
            className="bg-white text-black"
          ></textarea>
        </div>
        <div>
          <label htmlFor="allergens_en">Allergens (en)</label>
          <input
            name="allergens_en"
            type="text"
            id="allergens_en"
            onChange={handleInputChange}
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="allergens_fi">Allergens (fi)</label>
          <input
            name="allergens_fi"
            type="text"
            id="allergens_fi"
            onChange={handleInputChange}
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="type">Type of course *</label>
          <input
            name="type"
            type="text"
            id="type"
            required
            onChange={handleInputChange}
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="weekday">Day *</label>
          <input
            name="weekday"
            type="text"
            id="weekday"
            required
            onChange={handleInputChange}
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="price">Price (€) *</label>
          <input
            name="price"
            type="number"
            id="price"
            min="0"
            step="0.01"
            required
            onChange={handleInputChange}
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="calories">Calories</label>
          <input
            name="calories"
            type="number"
            id="calories"
            min="0"
            onChange={handleInputChange}
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="carbs">Carbs</label>
          <input
            name="carbs"
            type="number"
            id="carbs"
            min="0"
            onChange={handleInputChange}
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="fat">Fat</label>
          <input
            name="fat"
            type="number"
            id="fat"
            min="0"
            onChange={handleInputChange}
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="saturated_fat">Saturated fat</label>
          <input
            name="saturated_fat"
            type="number"
            id="saturated_fat"
            min="0"
            onChange={handleInputChange}
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="protein">Protein</label>
          <input
            name="protein"
            type="number"
            id="protein"
            min="0"
            onChange={handleInputChange}
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="fiber">Fiber</label>
          <input
            name="fiber"
            type="number"
            id="fiber"
            min="0"
            onChange={handleInputChange}
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="available">Available</label>
          <input
            name="available"
            type="number"
            id="available"
            min="0"
            max="1"
            onChange={handleInputChange}
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="file">File</label>
          <input
            name="file"
            type="file"
            id="file"
            accept="image/*, video/*"
            onChange={handleFileChange}
            className="bg-white text-black"
          />
        </div>
        <img
          src={
            file
              ? URL.createObjectURL(file)
              : 'https://placehold.co/200?text=Choose+image'
          }
          alt="preview"
          width="200"
        />
        <button
          type="submit"
          className="hover:bg-green-600 border border-b-8 border-white active:scale-95 transition"
          //disabled={file && inputs.title.length > 3 ? false : true}
        >
          Add
        </button>
      </form>
    </div>
  );
};

export default AddDish;
