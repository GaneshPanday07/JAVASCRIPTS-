
let number = 153;
let orignal = number;
let armstrong = 0;

while(number > 0){
    let remainder = number % 10;
    let cube = remainder*remainder*remainder;
    armstrong = armstrong + cube;
    number = Math.floor(number / 10);
}

if(orignal === armstrong){
    console.log("Armstrong number");
}else{
    console.log("Not armstrong number")
}