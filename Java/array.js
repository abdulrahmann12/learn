let myArray = [1, 2, 3, 4, 5];
console.log(myArray); // Output: [1, 2, 3, 4, 5]
console.log(myArray[0]); // Output: 1
console.log(myArray[4]); // Output: 5

console.log(myArray.length); // Output: 5
console.log(Array.isArray(myArray)); // Output: true
console.log(JSON.stringify(myArray)); // Output: [1, 2, 3, 4, 5]


myArray.forEach((element, index) => {
    console.log(`Element at index ${index}: ${element}`);
});

myArray.push(6);
console.log(myArray); // Output: [1, 2, 3, 4, 5, 6]

const fruits = ["Apple", "Orange", "Apple", "Mango"];
let position = fruits.lastIndexOf("Apple") + 1;
console.log(`The last occurrence of "Apple" is at position: ${position}`); // Output: The last occurrence of "Apple" is at position: 3


let mySet = new Set([1, 2, 3, 4, 5]);


mySet.add(6);
mySet.delete(3);
mySet.clear();
mySet.has(2); // Output: true
console.log(mySet); // Output: Set { 1, 2, 3, 4, 5, 6 }

const myIterator = mySet.values();


let text = '';

for(x of mySet) {
    text += x + ' ';
}
console.log(text); // Output: 1 2 3 4 5


let myMap = new Map();
myMap.set('name', 'John');
myMap.set('age', 30);
myMap.set('city', 'New York');

console.log(myMap.get('name')); // Output: John
console.log(myMap.has('age')); // Output: true
console.log(myMap.size); // Output: 3

const myMapIterator = myMap.entries();

for (const [key, value] of myMapIterator) {
    console.log(`${key}: ${value}`);
}

const pattern = /cat/i;
console.log(pattern.test("I have a CAT cat")); // Output: true

const text3 = "عندي 3 قطط و 5 كلاب";
console.log(text3.match(/\d/g)); // Output: [ '3', '5' ]
console.log(text3.match(/\d/g)); // Output: [ '3', '5' ]

const egyptPhone = /^01[0125]\d{8}$/
console.log(egyptPhone.test("01012345678"))
console.log(egyptPhone.test("0101234567"))
console.log(egyptPhone.test("010123456780"))
