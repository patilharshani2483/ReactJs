const URL="https://api.freeapi.app/api/v1/public/randomproducts?page=1&limit=10&inc=category%252Cprice%252Cthumbnail%252Cimages%252Ctitle%252Cid&query=mens-watches";
//show in html
const factpara=document.querySelector("#fact");
const btn=document.querySelector("#btn");

let promise=fetch(URL)
console.log(promise);

//using async and await :synnonzation function
//kisi bhi api ko call krke usase data mangwana :sync task
//promise run hua uske bad thoda delay ke bad response aaya this is called the aync await,page reaload nhi ho raha he:runtime sari chize update ho rahi he
const getFacts =async()=>{
    console.log("Aync is loading.........");
    
    let response=await fetch(URL); //is kam ko time lag sakta he,rerurn response
    console.log(response);
    console.log(response.status);

    //perfcat data ke liye(formate)
    //Json: is used to convert the json to js object,second promise return krta he 
      let data=await response.json();
      console.log(data);
    //   console.log(data[0]);
    //   console.log(data[1].text);

factpara.innerText = data.data.data[1].title;    
};

btn.addEventListener("click",getFacts);


getFacts();
