function analyzeMarks(marksObj) {
    let total = 0;
    let hieghtMarks = -Infinity;
    let hieghtSubject = '';

    let lowestMark = Infinity;
    let lowestSubject = '';

    for (let marks in marksObj) {
        total += marksObj[marks];

        if (marksObj[marks] > hieghtMarks) {
            hieghtMarks = marksObj[marks];
            hieghtSubject = marks;

        }
        if (marksObj[marks] < lowestMark) {
            lowestMark = marksObj[marks];
            lowestSubject = marks;

        }


    }
    const average = total / Object.keys(marksObj).length;


    return { total, average, hieghtSubject, lowestSubject };
}

const input = { math: 78, english: 65, physics: 88, bangla: 55 }
const input2 = { ict: 90, biology: 90, chemistry: 70 }


const result = analyzeMarks(input);
const result2 = analyzeMarks(input2);
console.log(result);
console.log(result2);