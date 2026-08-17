const fs = require('fs');
const path = require('path');
const saveGrades = require('./save.grades');

const filePath = path.join(__dirname, '../data/grades.json');

function updateGrade(idOrName, newGrade) {
  const data = fs.readFileSync(filePath, 'utf8');
  const grades = JSON.parse(data);

  const record = grades.find((g) => g.id === idOrName || g.name === idOrName);

  if (!record) {
    console.log(`❌ محدش لقيته بالـ ID أو الاسم: ${idOrName}`);
    return;
  }

  const oldGrade = record.grade;
  record.grade = newGrade;

  saveGrades(grades);
  console.log(`✏️ تم تحديث درجة "${record.name}" من ${oldGrade} لـ ${newGrade}`);
}

module.exports = updateGrade;
