//part 1 ;task 1
const name= 'esther' 
console.log(name)

var age = 10;
age = 12;
console.log(age)

if (true) {
let x = 5;
console.log(x)
}

   //part 1; task 2
let blockvariable = "i am inside the block!";
console.log(blockvariable); //this is correct
console.log(blockvariable);  //this will thro error

 //part 1; task 3
let myName = "Faith"
let myAge = 20
const greeting =`hello, my name is ${myName} and i am ${myAge} years old`
console.log(greeting)  // hello my name is faith and i am 20 years old

  //part 1; task 4
console.log(typeof null);
console.log(typeof undefined);
console.log(typeof NaN);
console.log(typeof "Hello universe");
console.log(typeof 32);

  //part 1; task 5
let A = 15
let B = 6
console.log(A + B);    // 21 addition
console.log(A- B);   // substraction
console.log(A * B);  // Multiplication
console.log(A / B);  // Division
console.log(A % B);  // Pecentage

//part 2; task 6
if (false) {
    console.log('TRUTHY');
} else{
    console.log('FALSY') // thus will run
}
  if (0) {
     console.log('TRUTHY');
  } else{
    console.log('FALSY')  // this will run
  }
   if ("") {
    console.log('TRUTHY');
  } else{
    console.log('FALSY')  // this will run
   }
if (null) {
    console.log('TRUTHY')
}else{
    console.log('FALSY')  // this will run
}
if (undefined) {
   console.log('TRUTHY')
} else{
    console.log('FALSY')  // this will run
}
if (NaN) {
    console.log('TRUTHY')
} else{
    console.log('FALSY'); // this will run
}

  //part 2; task 7
//Implicit Type Conversion 
// The + operator with a string triggers string concatenation
 let resultAdd ="10" + 5
 console.log(resultAdd);

 // the + operator is overloaded in javascript.
// when it sees a String("10"), it coerces the number (5) in a string that joins them together

// Other arithmetic operators force Number conversion
  let resultSub = "10" - 5;
console.log(resultSub);
// unlike the plus sign the minus operator has no meaning for string. Javascript coerces the string("10") into the number (10) so it can perform the maths.
 
  // part 2; task 8
//using string() to convert a number
let num = 123;
let strResult = String(num);
console.log(strResult);   //output: "123"
// converts the numeric value 123 into its string representation

//Using number() to convert a numeric string
let price = "49.99";
let numResult = Number(price)
console.log(numResult);  //output: 49.99
// parses the string "49.99" into an actual number for calculations.

//using boolean() with a surprising result
let emptyArray = [];
let boolResult = Boolean(emptyArray);
console.log(boolResult); // output: true
//in JS, an empty array [] is considered "truthy." even though the array has no content, the object itself exists, so boolean([]) evaluateto true

//using number("")
(Number("")) //output: 0
//converting an entirely empty string to a number result in 0

  // part 2; task 9
let score = 78;
let grade = score >= 50 ? "pass" : "fail";
console.log(`score: ${score}, Result: ${grade}`)

  // part 2; task 10
//using string vs. number
console.log(5 == "5");  //true
console.log(5 === "5");  //false

//using boolean vs. number
console.log(1 == true);  //true
console.log(1 === true); //false

//using null vs. underfined
console.log(null == undefined)  //true
console.log(null === undefined); //false

  //part 3; task 11
function getDisplayName(user) {
    return user?.username ?? 'Anonymous';
}

 function typeChecker(val) {
   if (val === null) 
  return 'null (special - typeof returns object)';
 }

if (typeof val === 'number' && Number .isNaN(val)) {
    return 'Nan (type: number)';
}
return `${val} (type: ${typeof val})`;

   //part 3; task 12
console.log(typeChecker(null));
console.log(typeChecker(NaN));
console.log(typeChecker(42));
console.log(typeChecker(true));
console.log(typeChecker("Hello"));

  //part 3; task 13
console.log("Test 1:", 10 + 2 * 5 ** 2);  // Expected 60
console.log("Test 2:", 20 > 10 + 5 && !false);  //Expected true
console.log("Test 3:", typeof 100 + "units" === "number units");  // Expected: true  //Expected: true
console.log("Test 4:", 50 - 10 / 2 * 3)   // Expected 35
console.log("Test 5:", false ? 10 : 5 + 2 * 3);  // Expected 11












