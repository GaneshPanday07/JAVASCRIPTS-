let reverse = (str) => {
    let rev = "";
     for(let i = str.length - 1; i >= 0; i--){
        rev += str[i];
     }
     return rev;
    
}

console.log(reverse("Rama"))


function rev(s){
    let reverse = "";
    for(let i = s.length-1; i >= 0; i--){
        reverse += s[i];
    }
    return reverse;
}

console.log(rev("umar"))


