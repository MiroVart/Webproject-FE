import {useWeather} from '../hooks/apiHooks';
const Weather = () => {
  const {weatherData} = useWeather();
  const temperature = weatherData?.current?.temperature_2m || 'N/A';
  const temperatureUnit =
    weatherData?.current_units?.temperature_2m || 'celsius';
  let weatherIcon = '';
  let altText = '';
  if (weatherData?.current?.cloud_cover < 20) {
    weatherIcon =
      'https://cdn.meteocons.com/3.0.0-next.10/svg-static/fill/clear-day.svg';
    altText = 'Clear';
  } else if (weatherData?.current?.cloud_cover < 80) {
    weatherData?.current?.precipitation >= 0.1
      ? ((weatherIcon =
          'https://cdn.meteocons.com/3.0.0-next.10/svg-static/fill/partly-cloudy-day-rain.svg'),
        (altText = 'Partly cloudy and rainy'))
      : ((weatherIcon =
          'https://cdn.meteocons.com/3.0.0-next.10/svg-static/fill/partly-cloudy-day.svg'),
        (altText = 'Partly cloudy'));
  } else {
    weatherData?.current?.precipitation >= 0.1
      ? ((weatherIcon =
          'https://cdn.meteocons.com/3.0.0-next.10/svg-static/fill/rain.svg'),
        (altText = 'Rainy'))
      : ((weatherIcon =
          'https://cdn.meteocons.com/3.0.0-next.10/svg-static/fill/cloudy.svg'),
        (altText = 'Cloudy'));
  }
  return (
    <div>
      <p>
        Weather at the location: {temperature} {temperatureUnit}{' '}
        {
          <img
            src={weatherIcon}
            alt={altText}
            width="30"
            height="30"
            className="inline-block"
          />
        }
      </p>
    </div>
  );
};

export default Weather;
