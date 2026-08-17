const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/grades.json');

function readGrades() {
  const data = fs.readFileSync(filePath, 'utf8');
  const grades = JSON.parse(data);

  console.log('\n📋 درجات الطلاب:');
  if (grades.length === 0) {
    console.log('  مفيش درجات مسجلة');
  } else {
    grades.forEach((g) => {
      console.log(`  #${g.id} - ${g.name} | ${g.subject}: ${g.grade}`);
    });
  }
  console.log('');

  return grades;
}

module.exports = readGrades;
