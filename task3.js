// if target addition by indexing print array is 0 , if target not addition print 1 and don't have index print 2
// Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].
function twoSum(nums, target) {

    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] == target) {
                return [i, j]
            }
        }
    }
}
// console.log(twoSum([2,7,11,15], 9));

function addTwoNumbers(l1, l2) {
    let reversedl1 = []
    let reversedl2 = []
    for (let i = l1.length - 1; i >= 0; i--) {

        reversedl1.push(l1[i])
        reversedl2.push(l2[i])
    }

    let num1 = 0;
    let num2 = 0;
    for (let i = 0; i < reversedl1.length; i++) {
        num1 = num1 * 10 + reversedl1[i];
        num2 = num2 * 10 + reversedl2[i];

    }
    let sumOfNum = num1 + num2;
    let arr = [];
    while (sumOfNum > 0) {
        let digit = sumOfNum % 10;      // শেষ digit
        arr.unshift(digit);        // সামনে ঢোকাও
        sumOfNum = Math.floor(sumOfNum / 10); // num কমাও
    }
    let resultOfArr = []
    for (let i = arr.length - 1; i >= 0; i--) {
        resultOfArr.push(arr[i])
    }
    return resultOfArr;

};
console.log(addTwoNumbers([9,9,9,9,9,9,9], [9,9,9,9]));