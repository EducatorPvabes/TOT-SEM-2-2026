// console.log("React index.js file loaded");
// console.log("one");
// console.log("two");
// console.log("three");

// console.log("one")
// setTimeout(() => {
//     console.log("two")
// }, 2000)
// console.log("three")

let mypromise = new Promise((resolve, reject) => {
    let age=15;
    if(age>18){
        throw new Error("Age is not valid");                    
            resolve("You are eligible to vote");
    } else {
        reject("You are not eligible to vote");
    }   
    })

    // console.log(mypromise)
    mypromise.then((message) => {
        console.log("This is in the then " + message);
    }).catch((message) => {
        console.log("This is in the catch " + message)
    })
// .finally(() => {
//     console.log("This is in the finally block")
// }