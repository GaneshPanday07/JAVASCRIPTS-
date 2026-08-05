
let fruits = [ "apple","banana","grapes","mango","papaya" ];                         

for(let i = 0; i < fruits.length; i++){
    console.log(fruits[i])
}
console.log();
console.log(fruits[0]);

console.log(fruits[fruits.length-1]);
fruits.push("ks")
console.log(fruits[fruits.length - 1]);
fruits.pop("ks");
console.log(fruits[fruits.length - 1]);

for(let fruit of fruits){
    console.log(fruit)
}