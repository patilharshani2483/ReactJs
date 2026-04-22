const btn = document.querySelector("#btn");
const result = document.querySelector("#result");

btn.addEventListener("click", async () => {
    let title = document.querySelector("#title").value;

    let response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: title,
            body: "User input data",
            userId: 1
        })
    });

    let data = await response.json();

    result.innerText = "Post Created: " + data.title;
});