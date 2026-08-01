let number = 121;
let original = number;
let rev = 0;

for (let i = number; number > 0; ) {
  let rem = number % 10;
  rev = rev * 10 + rem;
  number = Math.floor((number /= 10));
}

if(original == rev){
    console.log("Palindrome");
}else{
    console.log("Not palindrome");
}