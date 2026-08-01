const prompt = require('prompt-sync')();
let num = Number(prompt("Enter number: "));

if(num < 0){
    console.log("Negitive number");
}else{
    console.log("Positive number");
}