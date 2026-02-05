function wordFrequency(sentence){

const words=sentence.split(" ");
let wordObject={};
for(let word of words){
    let wordLowerCase=word.toLowerCase();

   if(wordObject.hasOwnProperty(wordLowerCase)){
    wordObject[wordLowerCase]++;
   }else{
    wordObject[wordLowerCase]=1;
   }
}
return wordObject;

}
const sentence="I love JS and I love coding and JS is fun";
const helow= "Hello hello HELLO"

const result=wordFrequency(sentence);
console.log(result);
console.log(wordFrequency(helow));