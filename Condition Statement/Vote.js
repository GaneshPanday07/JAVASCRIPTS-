const prompt = require('prompt-sync')();

let age = Number(prompt("Enter Age: "));

if(age < 18){
    console.log("can't Vote");
}else{
    console.log("Can Vote");
}