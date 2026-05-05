

// const numbers = [1,2,3,4]

// function doubleNum(num){
//     return num *2
// }

// const doubled = numbers.map(num => doubleNum(num) )
// console.log(doubled)

// const tripled = numbers.map(num => num * 3)
// console.log(tripled)

// const quadrupled = numbers.map(function(num){
//     return num * 4
// })
// console.log(quadrupled)

// const students = [
//     {name: "Alex", grade: 85},
//     {name: "Amber", grade: 93},
//     {name: "Jordan", grade:60}
// ]

// const studentGrades = students.map(student => {
//     return student.grade
// })

// console.log(studentGrades)


// const greetings = students.map(student => "Hello " + student)
// console.log(greetings)

// const nameLength = students.map(name => name.length)
// console.log(nameLength)

// const numbers = [1, 2, 3, 4]

// function isEven(num) {
//     return num % 2 === 0

// }

// const evenCheck = numbers.map(num => isEven(num))
// console.log(evenCheck)

// const teacher = {
//     name: "Miguel",
//     age: 33,
//     isEnrolled: false,
//     grades: [85, 45, 70, 90]
// }

// student.goodbye = function() {
//     return "Goodbye!"
// }
// console.log(student.goodbye())

// const values = Object.values(teacher)
// console.log(values)

// const entries = Object.entries(teacher)
// console.log(entries)

// create new object with two keys and two values. 
//first key = name
//name = "Max"
//DOB = "8/24"

const me = {
    name: "Max",
    DOB: "8/24"
}

me.skill = ["HTML", "CSS", "JS"]
console.log(me)

delete me.name
console.log(me) 