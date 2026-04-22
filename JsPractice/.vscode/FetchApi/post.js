const URL="https://jsonplaceholder.typicode.com/posts";

const sendData = ()=>{
    fetch(URL,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            title:"My Post",
            body:"This is my content",
            userId:1

        })

    })
    .then(Response => Response.json())
    .then(data=>{
        console.log("Success:",data);
        
    })

    .catch(error =>{
        console.log("Error",error);
        
    });
};

sendData();