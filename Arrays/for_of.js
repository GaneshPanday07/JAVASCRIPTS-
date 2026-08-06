let fruits = ["apple", "banana", "grapes", "papaya", "mango"];

for(let fruit of fruits){
    console.log(fruit)
}

fruits.sort()
for (let fruit of fruits) {
  console.log(fruit);
}
fruits.reverse()
for (let fruit of fruits) {
  console.log(fruit);
}
console.log(fruits.includes("apple"))