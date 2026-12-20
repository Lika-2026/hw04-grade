// grades - მივანიჭოთ ქულები
function evaluateGrade(score) {
  let grade;

  // ქულების მინიჭება
  if (score >= 91) {
    grade = "A";
  } else if (score >= 81) {
    grade = "B";
  } else if (score >= 71) {
    grade = "C";
  } else if (score >= 61) {
    grade = "D";
  } else if (score >= 51) {
    grade = "E";
  } else {
    grade = "F";
  }

  // შევამოწმოთ, ჩააბარა თუ არა სტუდენტმა
  const status = score >= 51 ? "passed" : "not passed";

  console.log(`Score: ${score} | Grade: ${grade} | Status: ${status}`);

  // შეტყობინების გამოტანა შეფასების მიხედვით
  switch (grade) {
    case 'A':
      console.log('უმაღლესი შედეგია!');
      break;

    case 'B':
      console.log('ძალიან კარგი შედეგია!');
      break;

    case 'C':
      console.log('კარგია, მეტი შეგიძლია.');
      break;

    case 'D':
      console.log('საშუალო შედეგია, განაგრძე პრაქტიკა.');
      break;

    case 'E':
      console.log('დაბალი შედეგია, მეტი იმუშავე საკუთარ თავზე.');
      break;

    case 'F':
      console.log('სამწუხაროდ ვერ ჩააბარე, ნუ დაყრი ფარ-ხმალს, მეორედ გამოგივა!');
      break;

    default:
      console.log('შეფასება ვერ მოიძებნა.');
      break;
  }

  console.log("----------------------------------------------");
}

// ტესტის ქულების ზღვარი
const testScores = [0, 50, 51, 61, 71, 75, 85, 91, 100];

// თითოეული ქულის შემოწმება
for (const score of testScores) {
  evaluateGrade(score);
}