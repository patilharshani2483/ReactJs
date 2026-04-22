function getWeatherByLocation(callback)
{
    if(navigator.geolocation)
    {
        navigator.geolocation.getCurrentPosition(function(position){
            let lt=position.coords.latitude;
            let lg=position.coords.longitude;

            const url=`https://api.openweathermap.org/data/2.5/weather?lat=${lt}&lon=${lg}&appid=YOUR_API_KEY&units=metric`;

            let xhr=new XMLHttpRequest();
            xhr.open("GET",url,true);

            xhr.onload=function(){
                if(xhr.status ===200)
                {
                    let data=JSON.parse(xhr.responseText);
                    callback(null,data);
                }

                else{
                    callback("Error",null);
                }
            };
            xhr.send();
        });
    }
    }

    //call
    getWeatherByLocation(function(err,data){
        if(err)
        {
            console.log(err);
            
        }

        else{
            console.log("City",data.name);
            console.log("Temp",data.main.temp);
            console.log("Humidity:",data.main.humidity);
            
            
            
        }
    });
