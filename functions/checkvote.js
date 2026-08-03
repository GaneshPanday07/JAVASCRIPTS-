
const vote = (age) => {
    if(age < 18 ){
        return "can't Vote"
    }else {
        return "Can Vote"
    }
}

console.log(vote(34))