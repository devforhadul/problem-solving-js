
// 1.Map koira dan vai
// Practices:
// 1.
const price = [30, 45, 20, 60, 10]
const priceIncrease =  price.map(p=>{
    return p+13;
} )
// console.log(priceIncrease);

// 2.
const nameList = ['Messi', 'Maradona', 'Pele', 'Zidance', 'Ronaldo'];
const saperateover5 = nameList.filter((name)=> name.length > 5 );
//console.log(saperateover5);

// 3.
const numbers = [10, 15,20, 25, 30, 35];
const findOver20 = numbers.filter(num=> num > 20 );
//console.log(findOver20);

// 4.
const heightData = [65, 70, 68, 72, 68, 73];
const findOver69Inch = heightData.filter(height=> height > 69 );
//console.log(findOver69Inch);

// 5.
const someNumbers =[7, 10, 15, 20, 25, 30];
const checkDevide = someNumbers.map(some=> some /3 );
//console.log(checkDevide);

// 6.


// 7.


