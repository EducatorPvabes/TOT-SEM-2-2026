// console.log("Hello from React Dom app.jsx");

const parent = document.getElementById('container');
const root = ReactDom.createRoot(parent);
const h2= React.createElement("h2",{}, "Hello from React Dom");
root.render(h2);