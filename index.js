// console.log("React index.js file loaded");
// console.log("one");
// console.log("two");
// console.log("three");

// console.log("one")
// setTimeout(() => {
//     console.log("two")
// }, 2000)
// console.log("three")

// let mypromise = new Promise((resolve, reject) => {
//     let age=15;
//     if(age>18){
//         throw new Error("Age is not valid");                    
//             resolve("You are eligible to vote");
//     } else {
//         reject("You are not eligible to vote");
//     }   
//     })

    // console.log(mypromise)
    // mypromise.then((message) => {
    //     console.log("This is in the then " + message);
    // }).catch((message) => {
    //     console.log("This is in the catch " + message)
    // })
// .finally(() => {
//     console.log("This is in the finally block")
// }

// async function handlePromise() {
//     try{
//     const result = await mypromise;
//     } catch(error) {
//         console.log("This is in the catch " + error);
//     }
//     finally{
//         console.log("This is in the finally block");
//     }
// } 


// handlePromise();

// const response = fetch('https://fakestoreapi.com/PRODUCTS');
// response.then((res) => {
//     console.log(res);   
//     res.json().then((data) => {
//         console.log(data);
//     }).catch((err) => {
//         console.log("Error in parsing JSON: " + err);
//     })
// })

const container = document.getElementById('root');
const button = document.getElementById('btn');
const display = document.getElementById('display');
console.log(button);
let html = ""
// console.log(container);
async function getData() {
    try {
        display.innerHTML = "<h3 style='color: red;'>Loading...</h3>";
        const response = await fetch('https://fakestoreapi.com/PRODUCTS?LIMIT=5');
        const jsonres = await response.json();
        // console.log(json);
        jsonres.map((ele) => {
          html+=`<div><h2>${ele.title}</h2><h2>${ele.price}</h2><p>${ele.id}</p></div><hr/>`;
        });
        // container.innerHTML = `<h2 style="color: blue;">${jsonres[0].title}</h2>`;
        display.innerHTML = html;
    }catch (error) {
        console.log("Error caught: " + error);  
    }
    finally {
        display.innerHTML = " ";
}
}

button.addEventListener('click', () => getData());
// getData();
