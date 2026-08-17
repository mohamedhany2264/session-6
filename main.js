const addGrade = require('./modules/add.grade');
const deleteGrade = require('./modules/delete.grade');
const readGrades = require('./modules/read.grades');
const updateGrade = require('./modules/update.grade');

console.log('=== 🎓 Student Grades Manager ===');

addGrade('Ahmed', 'Math', 85);
addGrade('Sara', 'Science', 92);
addGrade('Omar', 'English', 78);

readGrades();

updateGrade('Sara', 95);

deleteGrade(1);

readGrades();
