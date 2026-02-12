//Task 2
function sumToNFormula(N) {
  if (N < 1) return 0;
  return (N * (N + 1)) / 2;
}
const N1 = 10;
console.log(`Sum of numbers from 1 to ${N1}:`, sumToNFormula(N1)); // Output: 55

const N2 = 100;
console.log(`Sum of numbers from 1 to ${N2}:`, sumToNFormula(N2)); // Output: 5050
//Task 4
const numbers = [1, 2, 3, 4, 5];

const sum = numbers.reduce((accumulator, currentValue) => {
  return accumulator + currentValue;
}, 0); 
console.log(sum); // Output: 15

//2.
const fruits = ['apple', 'banana', 'cherry', 'date'];
const searchValue = 'cherry';

const foundFruit = fruits.find(fruit => fruit === searchValue);

console.log(foundFruit); // Output: 'cherry' (if found) or 'undefined' (if not found)

//3.
const colors = ['red', 'green', 'blue', 'yellow'];
const Value = 'green';

const isAvailable = colors.includes(Value);

console.log(isAvailable); // Output: true

//Task 1
const title = document.getElementById('main-title');
title.innerText = "The New Title";
const box = document.getElementById('my-box');

// 2. Change style (background)
box.style.backgroundColor = 'lightblue';

// 4. Change color and font size
box.style.color = 'navy';
box.style.fontSize = '24px';

const para = document.getElementById('intro');
para.innerHTML = "Welcome to the <strong>Advanced Array</strong> lesson!";