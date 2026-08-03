
let n = 23;
let flag = 1;

let i = 2;

while(i < n){
    if(n%i == 0){
        flag = 0;
        break;
    }
    i++
}
if(flag === 1){
    console.log("prime")
}else {
    console.log("Not prime")
}