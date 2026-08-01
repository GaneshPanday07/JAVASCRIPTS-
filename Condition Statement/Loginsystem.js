const prompt = require('prompt-sync')();

let userName = prompt("Enten Name: ");
let password = Number(prompt("Enter password: "));

if(userName === "Ganesh" && password === 123456){
    console.log("Login Successfully.");
}else{
    console.log("*invalid userName or Password");
}