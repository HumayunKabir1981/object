function searchByPrefix(phonebook, prefix){
let startWith=[];

for(let str in phonebook){
if(str.startsWith(prefix)){
    startWith.push(str);
    
}
}
return startWith;
}

const phonebook = { rahim: "0181", karim: "0172", rafi: "0193" };
const prefix = "ra";

const filter=searchByPrefix(phonebook, prefix);
console.log(filter);

const phonebook2 = { mina: "013", mim: "014", rina: "015" };
const prefix2 = "mi";

const filter2=searchByPrefix(phonebook2, prefix2);
console.log(filter2);
