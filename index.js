
//  Magic text changer

// const inText = 'forhadul';
// function textReverse(text) {
//     const textArr = text.split('');
//     const result = [];


//     for (let i = 0; i < textArr.length; i++) {
//         if (textArr[i] !== '*') {
//             result.push(textArr[i]);
//         }
//     }
//     return result.join('')
// }

//console.log(textReverse(inText));

// const ipText = 'forhad';
// let result = '';
// for (let i = 0; i < ipText.length; i++) {
//     if (ipText[i] !== '*') {
//         result += ipText[i]
//     }
// }
// if(ipText.includes('*')){
//     result = result.split('').reverse().join('');
// }
// console.log(result);

//  remove vowel

// const inputString = ('hello world').split('')
// const vowel = ('aeiou').split('')
// let finalResult = [];
// for (let i = 0; i < inputString.length; i++) {
//     if(!vowel.includes(inputString[i])){
//         finalResult.push(inputString[i]);
//     }

// }
// console.log(finalResult.join(''));

// The Digit Doubler
// function gigitDoubler(inputText) {
//     let result = '';

//     for (let i = 0; i < inputText.length; i++) {
//         const char = inputText[i]
//         if (/\d/.test(char)) {
//             result = result + char + char;
//         } else {
//             result += char;
//         }
//     }
//     return result
// }

// console.log(gigitDoubler("a1b2c"));

// check vowel


// let strTxt = '10+20a+30'
// let txtArr = strTxt.split('');
// let numbers = []
// for (let i = 0; i < strTxt.length; i++) {
//     if (/\d/.test(strTxt)) {
//         console.log(strTxt[i]);
//         //numbers.push(txtArr[i])
//     }
// }
// console.log(numbers);


// 1. Positive, Negative, or Zero: Write a program that takes a number as input and prints whether it is positive, negative, or zero.

const number = 10
if(number > 0 ){
    console.log(number, "is Positive number");
}else if(number < 0 ){
    console.log(number, "is Negative number");
}else{
    console.log(number, "is Zero");
}

// 2.Even or Odd: Write a program that takes an integer as input and prints whether it is even or odd.

const ipNumber = 11;
if(ipNumber % 2 === 0){
    console.log(ipNumber, 'is Even number');
}else{
    console.log(ipNumber, 'is Odd number');
}

// 3.Voting Eligibility: Write a program that asks the user for their age. If they are 18 or older, print "You are eligible to vote." Otherwise, print "You are not yet eligible to vote."

const age = 150;
if(age >= 18){
    console.log("You are eligible to vote");
}else{
    console.log("You are not yet eligible to vote");
}

// 4.Largest of Two Numbers: Write a program that takes two numbers as input and prints the larger of the two.

const number1 = 80;
const number2 = 50;
if(number1 > number2){
    console.log('Large is: ', number1);
}else if(number2 > number1){
    console.log('Large ig: ', number2);
}

// 5.Discount Calculator: Write a program that asks for the price of an item. If the price is over $100, apply a 10% discount and print the final price. Otherwise, print the original price.

const productPrice = 100;
if(productPrice > 100){
    const discountPrice = productPrice *10/100;
    const finalPrice = productPrice - discountPrice
    console.log(finalPrice);
}else{
    console.log(productPrice);
}