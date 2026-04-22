//Step:1 Convert the city to latitude & longitude
const geocodedata=(city)=>{

    const url=`https://api.opencagedata.com/geocode/v1/json?q=${city}&key=68eec9e1c5d3434d9f78a77944bbb904`

    return fetch(url)
    .then(res=>res.json())
    .then(data=>{
        return{
            lat:data.results[0].geometry.lat,
            lng:data.results[0].geometry.lng
        }
    })


}

geocodedata("pune")
.then(result=>{
    console.log(result);
    
})
.catch(err=>{
    console.log(err);
    
})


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


//Step:3 Button Click Function

const getweather=()=>{
    const location=document.getElementById("location").value

    if(location === "")
    {
        alert("Please Enter City Name:")
        return
    }


    geocodedata(location)
    .then(result=>{
        return WeatherData(result.lat,result.lng)
    })
    .then(data=>{
        document.getElementById("city").innerHTML=location
        document.getElementById("temp").innerHTML=data.temp +"°C";
        document.getElementById("pressure").innerHTML=data.pressure
        document.getElementById("humidity").innerHTML=data.humidity
    })

    .catch(err=>{
        alert("city not found");
        console.log(err);
        
    })
}



