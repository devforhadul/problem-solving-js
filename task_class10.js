// Problem 1:
// Write a function checkType(value) that prints whether the value is a string, number, or boolean.
function checkType(value) {
    return typeof (value)
}
// console.log(checkType(50));


// Problem 2:
// Write a program that takes a number and prints:
// "Even" if the number is even
// "Odd" if the number is odd
function checkEvenOrOdd(num) {
    let result = null;
    if (num % 2 == 0) {
        result = num + " is Even number"
    } else {
        result = num + " is Odd number"
    }
    return result;
}
// console.log(checkEvenOrOdd(14));


// 2. Loops (for, while, forEach)
// Problem 3: Use a for loop to print all numbers from 1 to 10.
for (let n = 1; n <= 10; n++) {
    //console.log(n);
}


// Problem 4:
// Use a while loop to calculate the sum of numbers from 1 to 5.
let a = 1;
let sum = 0;
while (a <= 5) {
    sum += a;
    a++
}
// console.log("Sum of number 1 to 5: ", sum);


// Problem 5:
// Given an array ["apple", "banana", "cherry"], use forEach to print each fruit .

let fruits = ["apple", "banana", "cherry"];
// fruits.forEach((fruit, idx) => console.log(idx,fruit));



// 3. Functions + Arrays + Objects
// Problem 6:
// Create a function countPassFail(scores) that takes an array of numbers.
// Count how many scores are >= 60 (pass)
// Count how many scores are < 60 (fail)
// Return an object like: { pass: 3, fail: 2 }
function countPassFail(scores) {
    let result = {
        pass: 0,
        fail: 0
    }
    for (let i = 0; i < scores.length; i++) {
        if (scores[i] >= 60) {
            result.pass += 1;
        } else if (scores[i] < 60) {
            result.fail += 1;
        }
    }
    return result;
}
// console.log(countPassFail([30, 81, 90, 50, 71, 99]));
