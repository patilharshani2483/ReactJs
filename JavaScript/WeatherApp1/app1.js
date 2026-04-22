//Step:2  Get Weather using lat&lng

const lat = 18.5213738;
const lng = 73.8545071;
const WeatherData=(lat,lng)=>{

    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&appid=f7e41ce7e70845cc2b06568cfc7cfb4c&units=metric`

    return fetch(url)
    .then(res=>res.json())
    .then(result=>{
        return{
            city:result.name,
            temp:result.main.temp,
            pressure:result.main.pressure,
            humidity:result.main.humidity
        }
    })
}

WeatherData(lat, lng)
.then(data => {
    console.log(data);
})
.catch(err => {
    console.log(err);
});