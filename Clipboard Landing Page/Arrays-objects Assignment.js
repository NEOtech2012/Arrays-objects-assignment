const students = [
  { 
    id: 1, 
    name: 'David Alaba', 
    age: 20, 
    grades: [85, 92, 78] 
  },
  { 
    id: 2, 
    name: 'Gergor Kobel', 
    age: 22, 
    grades: [90, 88, 94] 
  },
  { 
    id: 3, 
    name: 'Lois Openda', 
    age: 19, 
    grades: [76, 82, 80] 
  },
  { 
    id: 4, 
    name: 'Dominico Beranid', 
    age: 21, 
    grades: [89, 91, 87] 
  },
  { 
    id: 5, 
    name: 'Steve Botman', 
    age: 20, 
    grades: [95, 85, 99] 
  }
];


function calculateAverage(grades) {
  // If the array is empty, return 0 to avoid errors
  if (grades.length === 0) return 0;

  // Sum the grades
  const sum = grades.reduce((acc, grade) => acc + grade, 0);
  
  // Calculate average
  const average = sum / grades.length;

  // Use toFixed(2) to round, then Number() to convert it back from a string
  return Number(average.toFixed(2));
}

const studentsWithAverage = students.map(student => {
  return {
    ...student, // This copies all existing properties (id, name, age, grades)
    average: calculateAverage(student.grades) // This adds the new property
  };
});

// To check your result:
console.log(studentsWithAverage);


function getPassingStudents(studentsArray) {
  // .filter() creates a new array with students who meet the condition
  return studentsArray.filter(student => {
    // Condition: does the student's average meet or exceed 60?
    return student.average >= 60;
  });
}

// Now, we use the 'studentsWithAverage' array we created in Question 2
const passing = getPassingStudents(studentsWithAverage);

// To check your result:
console.log("Passing Students:", passing);


function calculateClassAverage(studentsArray) {
  // If the array is empty, return 0 to prevent division by zero
  if (studentsArray.length === 0) return 0;

  // 1. Sum up all student averages
  const totalSum = studentsArray.reduce((accumulator, student) => {
    return accumulator + student.average;
  }, 0); // 0 is the starting value for the accumulator

  // 2. Divide by the number of students
  const classAvg = totalSum / studentsArray.length;

  // 3. Round to 2 decimal places and convert back to a number
  return Number(classAvg.toFixed(2));
}

// Using the array from Question 2:
const classAvg = calculateClassAverage(studentsWithAverage);

console.log(`The class average is: ${classAvg}`);

function findStudentById(students, id) {
  // .find() returns the first element that matches the condition
  const foundStudent = students.find(student => student.id === id);

  // If foundStudent is undefined (not found), return null
  return foundStudent || null;
}

// Testing the function:
const student3 = findStudentById(studentsWithAverage, 3);
const unknownStudent = findStudentById(studentsWithAverage, 99);

console.log("Student with ID 3:", student3);
console.log("Student with ID 99:", unknownStudent); 