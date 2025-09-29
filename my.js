
// Problem 1: Print Even Numbers in a Range (1-50)
for(let a = 1; a <= 50; a++ ){
    if(a % 2 == 0){
        console.log("Even numbers:",a);
    }
}

// Problem 2: Sum of Odd Numbers
// Description: Write a program that calculates the sum of all odd numbers between 1 - 100;
let sumOdd = null;
for(let b = 1; b < 101; b++){
    if(b % 2 !== 0){
        sumOdd += b;
    }
}
console.log("Sum of odd numbers: ",sumOdd);