
const is_prime = (number) =>{
    if(number >= 1){
        flag = 1;
        if(number <= 2){
            return "Not Prime Number"
        }
        for(let i = 2; i < number; i++){
            if(number % i == 0){
                flag = 0;
            }
        } 

        if(flag == 1){
            return "Prime Number"
        }else{
            return "Not Prime Number"
        }
    }else{
        return "Not valid Number"
    }
}

let result = is_prime(7)
console.log(result) 