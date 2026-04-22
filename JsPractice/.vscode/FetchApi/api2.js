//using promise cahning
const URL = "https://api.freeapi.app/api/v1/public/randomproducts?page=1&limit=10&inc=category%252Cprice%252Cthumbnail%252Cimages%252Ctitle%252Cid&query=mens-watches";

const factpara = document.querySelector("#fact");
const btn = document.querySelector("#btn");

function getFacts() {
    fetch(URL)
        .then((response) => {
            return response.json();
        })
        .then((data) => {
            console.log(data);

            factpara.innerText = data.data.data[4].title;
        })
        .catch((error) => {
            console.log("Error:", error);
        });
}

btn.addEventListener("click", getFacts);