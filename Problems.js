
// Problem 1: Reverse a String
function reverseString(text) {
    return (text.split('').reverse().join(''));
}
const reversed = reverseString('forhad');
//console.log(reversed);


// Problem 2: Count Vowels in a String
function countVowel(text) {
    let input = text.split('');
    let vowels = ('aeiou').split('');
    let totalVowel = 0;

    for (const ip of input) {
        for (const vw of vowels) {
            if (ip === vw) {
                totalVowel++;
            }
        }
    }
    return totalVowel;
}
const vowels = countVowel('forhadul');
//console.log(vowels);


// Problem 3: Check for Palindrome
function checkPalindrome(txt) {
    const str = txt.toLowerCase();
    const reversed = str.split('').reverse().join('');
    return txt === reversed;

}
const result = checkPalindrome('hello');
//console.log(result);


// Problem 4: Find the Maximum Number
function findMaximum(numbers) {
    const i = numbers[0]
    for (const big of numbers) {
        if (i < big) {
            return big;
        }
    }

}
const largeNumber = findMaximum([5, 1, 9, 3])
//console.log(largeNumber);


// Problem 5: Remove Duplicates from an Array
function removeDuplicate(numbers) {
    const unqueNumber = [];
    for (let i = 0; i < numbers.length; i++) {
        if (!unqueNumber.includes(numbers[i])) {
            unqueNumber.push(numbers[i])
        }
    }
    return unqueNumber;
}
const afterRemoveDuplicat = removeDuplicate([1, 2, 2, 3, 4, 4]);
//console.log(afterRemoveDuplicat);


// Problem 6: Sum of All Numbers in an Array
function sumOfArray(numbers) {

    let sum = 0
    for (const s of numbers) {
        sum  += s;
    }
    return sum;
}
const totalSum = sumOfArray([20, 30, 10])
//console.log(totalSum);


// Problem 7: Find Even Numbers in an Array
function findEvenNumber(numbers) {
    const evenNumber = [];
    for (const even of numbers) {
        if (even % 2 == 0) {
            evenNumber.push(even);
        }
    }
    return evenNumber;
}
const evenNumbers = findEvenNumber([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
console.log(evenNumbers);


// Problem 8: Capitalize First Letter of Each Word
function capitalizeFirstLetter(text) {
    const txt = text.split(' ')
    const capitaliz = txt.map(t => t[0].toUpperCase() + txt.slice(1));
    return capitaliz.join(' ')
}
const capitalizedResult = capitalizeFirstLetter('hello world');
//console.log(capitalizedResult);


// Problem 9: Find the Factorial of a Number
function findFactorial(num) {
    let r = 1;
    for (let i = 1; i <= num; i++) {
        r = r * i
    }
    return r;
}
const factorialResult = findFactorial(6)
//console.log(factorialResult);




// Problem 10: PingPong Challenge
function pingPongCha() {
    for (let i = 1; i <= 20; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log('PingPong');
        } else if (i % 3 == 0) {
            console.log('Ping');
        } else if (i % 5 === 0) {
            console.log('Pong');
        } else {
            console.log(i);
        }
    }
}
//const pingPongResult = pingPongCha();



