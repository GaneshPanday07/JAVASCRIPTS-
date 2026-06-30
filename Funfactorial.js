//Create a function to find the factorial of a number.

let factorial = (n) => {
    let fact = 1;
    for(let i=1; i<=n; i++){
        fact *= i;
    }
     return fact;
}

console.log(factorial(4))


function fact(n){
    let f = 1;
    for(let i = 1; i<= n; i++){
        f *= i;
    }
    return f;
}

console.log(fact(5))