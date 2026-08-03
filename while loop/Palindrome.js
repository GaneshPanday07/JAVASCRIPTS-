
let number = 121;
let orignal = number;
let reverse = 0;

while(number > 0){
    let remainder = number % 10;
    reverse = reverse*10+remainder;
    number = Math.floor(number / 10)
}
console.log(reverse)

if(orignal === reverse){
    console.log("palindrome")
}else{
    console.log("Not palindrome")
}