function textStats(text) {

    let charCount = 0;
    let wordCount = 0;
    const vowel = "aeiouAEIOU"
    let vowlCount = 0;
    let consCount = 0;

    let words = text.split(" ");
    for (let word of words) {
        wordCount++;
    }

    for (let char of text) {
        if (char !== " ") {
            charCount++;
        }

        if (char >= 'a' && char <= 'z' || char >= 'A' && char <= 'Z') {

            if (vowel.includes(char)) {
                vowlCount++;
            } else {
                consCount++;
            }
        }

    }
    return {
        charCount, wordCount, vowlCount, consCount
    }
}

const text = "JavaScript is fun to learn";

const con = textStats(text);
console.log(con);

const text2 = "I am OK";

const con2 = textStats(text2);
console.log(con2);

