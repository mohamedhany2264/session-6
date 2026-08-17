const fs = require('fs');
const path = require('path');
const saveGrades = require('./save.grades');

const filePath = path.join(__dirname, '../data/grades.json');

function deleteGrade(idOrName) {
  const data = fs.readFileSync(filePath, 'utf8');
  const grades = JSON.parse(data);

  const index = grades.findIndex((g) => g.id === idOrName || g.name === idOrName);

  if (index === -1) {
    console.log(`❌ محدش لقيته بالـ ID أو الاسم: ${idOrName}`);
    return;
  }

  const removed = grades.splice(index, 1)[0];
  saveGrades(grades);
  console.log(`🗑️ تم حذف درجة "${removed.name}" في مادة "${removed.subject}"`);
}

module.exports = deleteGrade;
