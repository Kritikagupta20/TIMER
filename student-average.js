// ============================================
//  TASK 3: Student Score Analysis
//  Average scores + top student finder
// ============================================

const students = [
  { name: "Alice", age: 22, scores: [78, 85, 92] },
  { name: "Bob",   age: 20, scores: [88, 90, 76] },
  { name: "Charlie", age: 21, scores: [95, 80, 85] },
];

// ── Calculate average for one student ────────
function calculateAverage(scores) {
  const total = scores.reduce((sum, score) => sum + score, 0);
  return parseFloat((total / scores.length).toFixed(2));
}

// ── Analyze all students ──────────────────────
function analyzeStudents(studentList) {
  let topStudent = null;
  let highestAverage = -Infinity;

  studentList.forEach((student) => {
    const avg = calculateAverage(student.scores);
    student.average = avg;

    console.log(`Student: ${student.name} | Age: ${student.age} | Scores: [${student.scores}] | Average: ${avg}`);

    if (avg > highestAverage) {
      highestAverage = avg;
      topStudent = student;
    }
  });

  console.log("\n----------------------------------------");
  console.log(`Top Student: ${topStudent.name} with an average score of ${highestAverage}`);
  console.log("----------------------------------------");

  return topStudent;
}

// ── Run analysis ──────────────────────────────
analyzeStudents(students);
