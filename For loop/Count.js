
let count = 0;
let n = 3; 
for(let i = 1; i <= 50; i++){
    if(i % n ==0){
        count++;
        console.log(i);
    }
}
console.log("total numbes that divide by n = ",count);