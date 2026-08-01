
let number = 123;
let count = 0;

while(number > 0){
    count++;
    number = Math.floor(number /= 10);
}
console.log(count)