let numbers = [1,2,3,4,5,6,7,8,9,1]


let even = 0;
let odd = 0;
let evens = numbers.filter(number => 
    {if(number % 2 == 0){
        even++;
        return even;
    }
})

console.log(evens)
console.log(even)