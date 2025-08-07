// 1. Comparison Operators
// Use the == operator to compare two numeric inputs
let num1 = 5;
let num2 = 5;
if (num1 == num2) {
    console.log("The numbers are equal.");
} else {
    console.log("The numbers are not equal.");
}

// Implement an age verification program using the >= operator
let age = 20;
if (age >= 18) {
    console.log("Eligible");
} else {
    console.log("Not Eligible");
}

// 2. If-Else & Nested Conditions
// Grading system based on user-provided marks
let marks = 85;
if (marks >= 80) {
    console.log("Aa");
} else if (marks >= 60) {
    console.log("Bb");
} else if (marks >= 40) {
    console.log("Cc");
} else {
    console.log("Faild");
}

// Score evaluation program
let score = 75;
if (score > 90) {
    console.log("Excellent");
} else if (score >= 70) {
    console.log("Good");
} else {
    console.log("Needs Improvement");
}

// 3. Arrays
// Initialize an array with five fruit names
let fruits = ['Apple', 'Banana', 'Orange', 'Mango', 'Pineapple'];
console.log("First fruit:", fruits[0]);
console.log("Last fruit:", fruits[fruits.length - 1]);

// 4. Adding, Removing, Inserting, Extracting Elements
// Append a new element to an existing array
fruits.push('Grapes');
console.log("After appending:", fruits);

// Remove the last element from an array
fruits.pop();
console.log("After removing the last element:", fruits);

// Add an element to the beginning of an array
fruits.unshift('Watermelon');
console.log("After adding to the beginning:", fruits);

// Remove the first element from an array
fruits.shift();
console.log("After removing the first element:", fruits);

// Insert a new element at a specific midpoint within an array
fruits.splice(2, 0, 'Peach');
console.log("After inserting at midpoint:", fruits);

// Extract a specific element from an array into a new array
let newFruitsArray = fruits.slice(1, 3);
console.log("Extracted elements:", newFruitsArray);
console.log("Original array after extraction:", fruits);

// 5. For Loops
// Generate and print the inverse multiplication table of 5
console.log("Inverse multiplication table of 5:");
for (let i = 10; i > 0; i--) {
    console.log(5 * i);
}

// Implement a flag variable within a for loop to check if a specific number is present
let numbers = [1, 2, 3, 4, 5, 6, 7];
let flag = false;
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === 5) {
        flag = true;
        console.log("Found");
        break;
    }
}
if (!flag) {
    console.log("Not Found");
}

// Write a loop that stops execution when the number 5 is detected
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === 5) {
        console.log("Number 5 found. Stopping the loop.");
        break;
    }
}
