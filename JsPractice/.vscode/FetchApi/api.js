// const URL = "http://universities.hipolabs.com/search?name=middle";
// //webpage pe print krne ke liye
// const factPara=document.querySelector("#fact");
// let promise = fetch(URL);
// console.log(promise);

// const getFacts = async () => {
//     console.log("Getting Data......");


//     let response = await fetch(URL);
//     console.log(response.status); //JSON fORMATE

//     //response se data perfcat form me show nhi hota jese hume browser me hota he show 
//     //AJAX:is Asynchronous JS&XML
//     //pehale data aana hota to vo xml file ke form me aata tha(api ko request bhejate he usaka formate xml)
//     //today date generally data format is the json not xml

//     //JSON :Javascript Object Notation(object jesa formate hota he )
//     // api ko hum AJAJ: Asynchronus javascript and json

//     //api process: Response(JSON)
//                 //    se 
//                 //    JSON(object) Convert    kene ke liye json method use krte he 

//                 //json method is asyn method


//     //Using Json :is return the second promise

//     let data=await response.json();
//     // console.log(data);
//     // console.log(data[0]);
    
//     // console.log(data[0].text);

//     factPara.innerText=data[0].name;



// };


document.addEventListener("DOMContentLoaded", () => {
    const factPara = document.querySelector("#fact");
    const URL = "http://universities.hipolabs.com/search?name=middle";

    const getFacts = async () => {
        try {
            let response = await fetch(URL);
            let data = await response.json();

            factPara.innerText = data.length > 0 ? data[0].name : "No universities found";
        } catch (err) {
            factPara.innerText = "Error fetching data";
            console.error(err);
        }
    };

    getFacts();
});
