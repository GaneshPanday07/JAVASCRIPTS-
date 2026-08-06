
const student = {

    name: "ganesh",

    greet() {
    console.log(`hello ${this.name}`);
    }
}

const {name: boss} = student;

student.greet()
console.log(boss)


const teacher ={...student};
console.log(teacher);