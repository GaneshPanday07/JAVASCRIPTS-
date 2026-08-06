const student = {
    Student_name: "ganesh",
    Father_name: "ND",
    MobileNo: 2343434343,
}

console.log(student)
//dot notation
console.log(student.Student_name)

//bracket notation
console.log(student["Student_name"])

student.MobileNo = 12345
console.log(student)
student.city = "delhi"

console.log(student)

delete student.Father_name;

console.log(student)