
const tempValue = document.querySelector('.temp-value')
const windValue = document.querySelector('.wind-value')
const humidityValue = document.querySelector('.humidity-value')
const pressureValue = document.querySelector('.pressure-value')
const apparentTemperatureValue = document.querySelector('.apparent_temperature-value')
const cloudCoverValue = document.querySelector('.cloud-cover-value')
async function getWeather(city) {
    const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=ru`
    );
    const geo = await geoResponse.json();

    if (!geo.results || geo.results.length === 0) {
        console.log('Город не найден');
        return;
    }

    const { latitude, longitude, name } = geo.results[0];

    const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,cloud_cover,surface_pressure,wind_speed_10m`
    );
    const data = await response.json();

    console.log(name, data);

    const temp = data.current.temperature_2m;
    const windSpeed = data.current.wind_speed_10m;
    const relative_humidity = data.current.relative_humidity_2m;
    const ApparentTemperature = data.current.apparent_temperature;
    const CloudCover = data.current.cloud_cover;

    const surf_pressure = data.current.surface_pressure;
    const pressureMmHg = Math.round(surf_pressure * 0.750062);

    tempValue.textContent = `${temp} ℃`
    windValue.textContent = `${windSpeed} km/h`
    humidityValue.textContent = `${relative_humidity} %`
    pressureValue.textContent = `${pressureMmHg} мм.рт.ст`
    apparentTemperatureValue.textContent = `${ApparentTemperature} ℃`
    cloudCoverValue.textContent = `${CloudCover} %`


    document.body.classList.remove('cold', 'veryCold', 'warm')
    if (temp <= -5) {
        document.body.classList.add('veryCold')
    } else if (temp > -5 && temp < 0) {
        document.body.classList.add('cold')
    } else {
        document.body.classList.add('warm')
    }



}

const form = document.querySelector('form');
const input = document.querySelector('input');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (text) {
        getWeather(text).catch(console.error);
    }

});
