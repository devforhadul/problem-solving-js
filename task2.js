
// Problem 1: Check prime number
function checkPrimeNum(number) {
    if (number <= 1) return "Not Prime number"
    let isPrime = true;
    for (let i = 2; i < number; i++) {
        if (number % i == 0) {
            isPrime = false;
        }
    }

    if (isPrime) return "Prime number"
    else return "Not Prime number"

}
// console.log(checkPrimeNum(14));

// Problem 2: Reverse String
function reverseString(str) {
    if (!str) return "Empty string!";
    let y = str.length - 1;
    let reversed = ''
    while (y >= 0) {
        reversed += str[y];
        y--
    }
    return reversed;

}
// console.log(reverseString('forhadul'));

// Problem 3: Sum of Multiples
function sumOfMultiples(number) {
    let sum = 0;
    for (let i = 1; i <= number; i++) {
        if (i % 3 == 0 || i % 5 == 0) {
            sum += i;
        }
    }
    return sum;
}
// console.log(sumOfMultiples(5));

// Problem 4: Count Passing Students
function countPassStudents(studentScores) {
    let passStudent = 0;
    for (let i = 0; i < studentScores.length; i++) {
        if (studentScores[i] >= 60) {
            passStudent += 1;
        }
    }
    return passStudent;
}
// console.log(countPassStudents([50, 65, 70, 39, 69]));

// Problem 5: Number Guessing Game
function guessingNumber(guessNumber) {
    const randomNumber = Math.floor(Math.random() * 10) + 1;
    console.log("Random number: ", randomNumber);
    if (randomNumber === guessNumber) {
        return "Correct"
    } else if (guessNumber > randomNumber) {
        return "Too high"
    }
    else {
        return "Too Low"
    }
}
// console.log(guessingNumber(5));