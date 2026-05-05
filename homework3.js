const students = [
  {
    name: "Alex",
    age: 22,
    isEnrolled: true,
    grades: [85, 92, 78, 90]
  },
  {
    name: "Jordan",
    age: 19,
    isEnrolled: true,
    grades: [88, 76, 95, 81]
  },
  {
    name: "Maya",
    age: 24,
    isEnrolled: false,
    grades: [91, 89, 94, 97]
  },
  {
    name: "Chris",
    age: 21,
    isEnrolled: true,
    grades: [65, 72, 70, 68]
  },
  {
    name: "Taylor",
    age: 20,
    isEnrolled: true,
    grades: [58, 64, 61, 55]
  }
];

// 1. Using forEach print each students name
// write code for #1 here

students.forEach(function(student) {
  console.log(student.name)
})


/* 2.
 Create a function that:
- Calculates a student's average grade
- Determines their letter grade based on their average using conditionals
- Returns both values
*/
//write code for #2 here
const results = [];

students.forEach(student => {
  let sum = 0;
  
  student.grades.forEach(grade => {
    sum += grade;
  });
  
  const average = sum / student.grades.length;
  
  let letterGrade = "";
  if (average >= 90) letterGrade = "A";
  else if (average >= 80) letterGrade = "B";
  else if (average >= 70) letterGrade = "C";
  else letterGrade = "F";

  results.push({
   ...student,
    
    average: average.toFixed(2),
    grade: letterGrade
  });
});
console.log(results)
/* 3. Using the function above^^^ use a map to add that average and letter grade into the correct student object using
the keys "averageGrade" and "letterGrade" so the final object should look something like this:

    {
    name: "Alex",
    age: 22,
    isEnrolled: true,
    grades: [85, 92, 78, 90]
    averageGrade: Decimal // add this new value
    letterGrade: "B" // add this new value
  }


*/
// write code for #3 here

// 4. Use filter to create a new array call topStudents for students who are enrolled and
// average grade is 80 or higher
// write code for #4 here
const topStudents = results.filter(student => student.average >= 80 && student.isEnrolled)
  console.log(topStudents)