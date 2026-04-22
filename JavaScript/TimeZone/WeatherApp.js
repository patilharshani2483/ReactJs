// Step:1 Convert city → lat & lng
const geocodedata = (city) => {

    const url = `https://api.opencagedata.com/geocode/v1/json?q=${city}&key=68eec9e1c5d3434d9f78a77944bbb904`;

    return fetch(url)
        .then(res => res.json())
        .then(data => {

            if (data.results.length === 0) {
                throw new Error("City not found");
            }

            return {
                lat: data.results[0].geometry.lat,
                lng: data.results[0].geometry.lng
            };
        });
};


// Step:2 Get Weather using lat & lng
const WeatherData = (lat, lng) => {

    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&appid=f7e41ce7e70845cc2b06568cfc7cfb4c&units=metric`;

    return fetch(url)
        .then(res => res.json())
        .then(result => {

            return {
                city: result.name,
                temp: result.main.temp,
                pressure: result.main.pressure,
                humidity: result.main.humidity,
                timezone: result.timezone
            };
        });
};


// Step:3 Button Click Function
const getweather = () => {

    const location = document.getElementById("location").value;

    if (location === "") {
        alert("Please Enter City Name");
        return;
    }

    // loading message
    document.getElementById("city").innerHTML = "Loading...";

    geocodedata(location)
        .then(result => WeatherData(result.lat, result.lng))
        .then(data => {

            document.getElementById("city").innerHTML = location;
            document.getElementById("temp").innerHTML = Math.round(data.temp) + " °C";
            document.getElementById("pressure").innerHTML = data.pressure + " hPa";
            document.getElementById("humidity").innerHTML = data.humidity + " %";

            const time = getLocalTime(data.timezone);
            document.getElementById("time").innerHTML = time;
        })
        .catch(err => {
            alert("City not found");
            console.log(err);
        });
};


// Step:4 Convert timezone → local time
const getLocalTime = (timezoneoffset) => {

    const utc = new Date().getTime() + (new Date().getTimezoneOffset() * 60000);
    const cityTime = new Date(utc + (timezoneoffset * 1000));

    return cityTime.toLocaleString();
};