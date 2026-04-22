// STEP 1: Convert city → latitude & longitude
const geocodedata=(city)=>{

    const url = `https://api.opencagedata.com/geocode/v1/json?q=${city},India&key=68eec9e1c5d3434d9f78a77944bbb904`

    return fetch(url)
    .then(res=>res.json())
    .then(data=>{
        return{
            lat:data.results[0].geometry.lat,
            lng:data.results[0].geometry.lng


        }
    })
}

//Step:2 Get Weather Using lat & lng
const Weatherdata=(lat,lng)=>{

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

//Step-3 Button Click Function
const getWeather=()=>{
    const location=document.getElementById("location").value

    if(location === "")
    {
        alert("Please Enter City Name")
        return
    }

    
    geocodedata(location)
    .then(result=>{
        return Weatherdata(result.lat,result.lng)
    })

    .then(data=>{
        document.getElementById("city").innerHTML=location //perfact locat ke liye 
        document.getElementById("temp").innerHTML=data.temp
        document.getElementById("pressure").innerHTML=data.pressure
        document.getElementById("humidity").innerHTML=data.humidity

    })

    .catch(err=>{
        alert("City not Found");
    })


}
