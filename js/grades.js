const nameAnswer = prompt('სტუდენტის სახელი:');
const student = nameAnswer && nameAnswer.trim() ? nameAnswer.trim() : 'სტუდენტი';

const scoreAnswer = prompt('ქულა (0–100):');
const score = Number(scoreAnswer);
console.log(`სტუდენტი: ${student}`);

if (!scoreAnswer || !scoreAnswer.trim() || !(score >= 0 && score <= 100)) {
    console.log('ქულა არასწორია — ჩაწერე რიცხვი 0-დან 100-მდე');
    alert('ქულა არასწორია — ჩაწერე რიცხვი 0-დან 100-მდე');
} else {
    let grade = '';
    if (score >= 91) {
        grade = 'A';
    } else if (score >= 81) {
        grade = 'B';
    } else if (score >= 71) {
        grade = 'C';
    } else if (score >= 61) {
        grade = 'D';
    } else if (score >= 51) {
        grade = 'E';
    } else {
        grade = 'F';
    }

    let comment = '';
    switch (grade) {
        case 'A':
            comment = 'ფრიადი!';
            break;
        case 'B':
            comment = 'ძალიან კარგი';
            break;
        case 'C':
            comment = 'კარგი';
            break;
        case 'D':
            comment = 'დამაკმაყოფილებელი';
            break;
        case 'E':
            comment = 'საკმარისი';
            break;
        default:
            comment = 'ვერ ჩააბარე — სცადე ხელახლა';
    }

    const result = grade === 'F' ? 'ვერ ჩააბარა' : 'ჩააბარა';

    console.log(`ქულა: ${score}`);
    console.log(`შეფასება: ${grade}`);
    console.log(`კომენტარი: ${comment}`);
    console.log(`სტატუსი: ${result}`);
    alert(`${student} — ${grade} (${result})`);
}