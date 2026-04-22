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