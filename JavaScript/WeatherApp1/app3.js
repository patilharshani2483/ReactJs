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
        return weatherData(result.lat,result.lng)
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

getweather();