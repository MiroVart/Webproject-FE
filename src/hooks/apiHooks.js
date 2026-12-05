import {useEffect, useState} from 'react';
import {fetchData} from '../utils/fetchdata';

const RESTAURANT_API = import.meta.env.VITE_RESTAURANT_API;
const WEATHER_API = import.meta.env.VITE_WEATHER_API;

const useWeather = () => {
  const [weatherData, setWeatherData] = useState(null);
  useEffect(() => {
    try {
      const getCurrentWeather = async () => {
        const weather = await fetchData(WEATHER_API);
        setWeatherData(weather);
      };
      getCurrentWeather();
    } catch (error) {
      console.log(error);
    }
  }, []);
  return {weatherData};
};

const useDishes = () => {
  const [dishesArray, setDishesArray] = useState([]);
  useEffect(() => {
    try {
      const getDishes = async () => {
        const dishFiles = await fetchData(RESTAURANT_API + '/dishes');
        // console.log(dishFiles);
        // const mediaFilesWithUsernames = await Promise.all(
        //   mediaFiles.map(async (item) => {
        //     const result = await fetchData(`${AUTH_API}/users/${item.user_id}`);
        //     return {...item, username: result.username};
        //   }),
        // );

        setDishesArray(dishFiles);
      };
      getDishes();
    } catch (error) {
      console.log(error);
    }
  }, []);

  const postDish = async (file, inputs, token) => {
    const formData = new FormData();
    console.log(file);
    console.log(inputs);
    if (file) {
      formData.append('file', file);
    }

    formData.append('dish_name_en', inputs.dish_name_en);
    formData.append('dish_name_fi', inputs.dish_name_fi);
    formData.append('type', inputs.type);
    formData.append('weekday', inputs.weekday);
    formData.append('price', inputs.price);
    formData.append('calories', inputs.calories);
    formData.append('carbs', inputs.carbs);
    formData.append('fat', inputs.fat);
    formData.append('saturated_fat', inputs.saturated_fat);
    formData.append('protein', inputs.protein);
    formData.append('fiber', inputs.fiber);
    formData.append('allergens_en', inputs.allergens_en || '-');
    formData.append('allergens_fi', inputs.allergens_fi || '-');
    formData.append('description_en', inputs.description_en || '-');
    formData.append('description_fi', inputs.description_fi || '-');
    formData.append('available', inputs.available);
    //formData.append('filename', file?.name || 'img-placeholder');

    const fetchOptions = {
      method: 'POST',
      headers: {
        //'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token,
      },
      body: formData,
    };

    const dishResponse = await fetchData(
      RESTAURANT_API + '/dishes',
      fetchOptions,
    );
    return dishResponse;
  };

  const deleteDish = async (dishId, token) => {
    return await fetchData(`${RESTAURANT_API}/dishes/${dishId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  };

  const modifyDish = async (id, inputs, token) => {
    const options = {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(inputs),
    };

    return await fetchData(RESTAURANT_API + '/dishes/' + id, options);
  };

  return {dishesArray, postDish, deleteDish, modifyDish};
};

const useOrders = () => {
  const [ordersArray, setOrdersArray] = useState([]);
  useEffect(() => {
    try {
      const getOrders = async () => {
        const orders = await fetchData(RESTAURANT_API + '/orders');
        // console.log(dishFiles);
        // const mediaFilesWithUsernames = await Promise.all(
        //   mediaFiles.map(async (item) => {
        //     const result = await fetchData(`${AUTH_API}/users/${item.user_id}`);
        //     return {...item, username: result.username};
        //   }),
        // );

        setOrdersArray(orders);
      };
      getOrders();
    } catch (error) {
      console.log(error);
    }
  }, []);

  const postOrder = async (file, inputs, token) => {
    const formData = new FormData();
    console.log(file);
    console.log(inputs);
    if (file) {
      formData.append('file', file);
    }

    formData.append('dish_name_en', inputs.dish_name_en);
    formData.append('dish_name_fi', inputs.dish_name_fi);
    formData.append('type', inputs.type);
    formData.append('weekday', inputs.weekday);
    formData.append('price', inputs.price);
    formData.append('calories', inputs.calories);
    formData.append('carbs', inputs.carbs);
    formData.append('fat', inputs.fat);
    formData.append('saturated_fat', inputs.saturated_fat);
    formData.append('protein', inputs.protein);
    formData.append('fiber', inputs.fiber);
    formData.append('allergens_en', inputs.allergens_en || '-');
    formData.append('allergens_fi', inputs.allergens_fi || '-');
    formData.append('description_en', inputs.description_en || '-');
    formData.append('description_fi', inputs.description_fi || '-');
    formData.append('available', inputs.available);
    //formData.append('filename', file?.name || 'img-placeholder');

    const fetchOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token,
      },
      body: formData,
    };

    const orderResponse = await fetchData(
      RESTAURANT_API + '/orders',
      fetchOptions,
    );
    return orderResponse;
  };

  const deleteOrder = async (orderId, token) => {
    return await fetchData(`${RESTAURANT_API}/orders/${orderId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  };

  const modifyOrder = async (id, inputs, token) => {
    const options = {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(inputs),
    };

    return await fetchData(RESTAURANT_API + '/orders/' + id, options);
  };

  return {ordersArray, postOrder, deleteOrder, modifyOrder};
};

const useMedia = () => {
  const [mediaArray, setMediaArray] = useState([]);
  useEffect(() => {
    try {
      const getMedia = async () => {
        const mediaFiles = await fetchData(RESTAURANT_API + '/media'); //?limit=10');

        const mediaFilesWithUsernames = await Promise.all(
          mediaFiles.map(async (item) => {
            const result = await fetchData(
              `${RESTAURANT_API}/users/${item.user_id}`,
            );
            return {...item, username: result.username};
          }),
        );

        setMediaArray(mediaFilesWithUsernames);
      };
      getMedia();
    } catch (error) {
      console.log(error);
    }
  }, []);

  const postMedia = async (file, inputs, token) => {
    const mediaData = {
      title: inputs.title,
      description: inputs.description,
      filename: file.filename,
      media_type: file.media_type,
      filesize: file.filesize,
    };

    const fetchOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token,
      },
      body: JSON.stringify(mediaData),
    };

    const mediaResponse = await fetchData(
      RESTAURANT_API + '/media',
      fetchOptions,
    );
    return mediaResponse;
  };

  return {mediaArray, postMedia};
};

const useUser = () => {
  const getUserInformation = async (userId) => {
    const user = await fetchData(`${RESTAURANT_API}/users/${userId}`);
    return user;
  };

  const getUserByToken = async (token) => {
    const result = await fetchData(`${RESTAURANT_API}/auth/me`, {
      headers: {Authorization: 'Bearer ' + token},
    });
    return result.user;
  };

  const postRegistration = async (inputs) => {
    const fetchOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(inputs),
    };

    const registrationResult = await fetchData(
      `${RESTAURANT_API}/users`,
      fetchOptions,
    );
    return registrationResult;
  };

  return {getUserInformation, getUserByToken, postRegistration};
};

const useAuthentication = () => {
  const postLogin = async (inputs) => {
    const fetchOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(inputs),
    };
    const loginResult = await fetchData(
      RESTAURANT_API + '/auth/login',
      fetchOptions,
    );
    console.log(loginResult);
    return loginResult;
  };

  return postLogin;
};
/*
const useFile = () => {
  const postFile = async (file, token) => {
    const formData = new FormData();
    formData.append('file', file);

    const fetchOptions = {
      method: 'POST',
      headers: {Authorization: 'Bearer ' + token},
      body: formData,
    };

    const fileData = await fetchData(RESTAURANT_FILE_UPLOAD, fetchOptions);

    return fileData;
  };

  return {postFile};
};
*/
export {
  useDishes,
  useMedia,
  useUser,
  useAuthentication,
  useWeather /*, useFile*/,
};
