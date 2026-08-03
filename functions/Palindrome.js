const palindrome = (number) => {
  let rev = 0;
  let orignal = number;
  while (number > 0) {
    let remainder = number % 10;
    rev = rev * 10 + remainder;
    number = Math.floor(number / 10);
  }
  
  if(orignal == rev){
    return "Palindrome Number";
  }else {
    return "Not Palindrome Number";
  }
};

console.log("reverse number =", palindrome(121));
