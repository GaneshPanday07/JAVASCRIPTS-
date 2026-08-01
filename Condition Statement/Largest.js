const prompt = require('prompt-sync')()

let a = Number(prompt("Enter a value: "));
let b = Number(prompt("Enter a value: "));
let c = Number(prompt("Enter a value: "));

if(a>b && a>c){
    console.log(a,",is the largest number.");
}else if(b>c){
    console.log(b,",is the largest number.");
}else{
    console.log(c,",is the largest number.");
}