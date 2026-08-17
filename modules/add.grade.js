const fs = require('fs');
const path = require('path');
const saveGrades = require('./save.grades');

const filePath = path.join(__dirname, '../data/grades.json');

function addGrade(name, subject, grade) {
  const data = fs.readFileSync(filePath, 'utf8');
  const grades = JSON.parse(data);

  const newId = grades.length === 0 ? 1 : Math.max(...grades.map((g) => g.id)) + 1;

  const newRecord = { id: newId, name, subject, grade };
  grades.push(newRecord);

  saveGrades(grades);
  console.log(`✅ تم إضافة درجة "${name}" في مادة "${subject}" (ID: ${newId})`);
}

module.exports = addGrade;
