
const reverse = (number) => {
    let rev = 0;
    while(number > 0){
        let remainder = number%10;
        rev = rev * 10 + remainder;
        number = Math.floor(number / 10); 
    }
    return rev;
}

console.log("reverse number =",reverse(12345))