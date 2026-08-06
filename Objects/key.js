const student = {
    name: "ganesh",
    course: "MCA",
    city: "delhi",
    rollno: 101,
}

console.log(Object.keys(student))
console.log(Object.values(student))
console.log(Object.entries(student))
console.log(student)

delete student.rollno;

console.log(student)

student.rollno = 101;
console.log(student)