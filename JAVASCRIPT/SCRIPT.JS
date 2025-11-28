// let age= prompt(" Enter your age :",23)
// console.log( "your age",age)
// let continoueFlag=confirm("are you sure want to processed?");
// if(continoueFlag)
// {
//     console.log("work fine ");
// }
// else{
//     console.log( "work is not fine")
// }

let form=document.getElementById("myform");
form.addEventListener("submit",function(event){
    event.preventDefault();
    let name=document.getElementById("name").value;
    let age=document.getElementById("age").value;
    console.log( "name:",name,"age",age);
});
let numbers=[1,3,4,5,6,7,8];
let name=["yaschilal"];
console.log(" number clg ",numbers);
document.writeln("name",name)
document.writeln("number writeln \n",numbers);
document.write(" <br> numbers write old version\n",numbers)
document.writeln("<br> number writeln",numbers);
// variable  let use mnay time 
// const isn't reassign  \

// function inside hte function clg

 function sum(a,b)
 {
    let c= a+b;
    console.log( c)
 }
 sum(23,56);

 // function outside of function
 function sum1(a,b)
 {
    let c= a+b;
    return c;
 }
 console.log( sum1(23,6));
 // Addition
function add(a, b) {
  return a + b;
}

// Subtraction
function subtract(a, b) {
  return a - b;
}

// Multiplication
function multiply(a, b) {
  return a * b;
}

// Division
function divide(a, b) {
  if (b === 0) {
    return "Error: Cannot divide by zero";
  }
  return a / b;
}

// Modulus (remainder)
function modulus(a, b) {
  return a % b;
}

// Example usage
console.log("Add:", add(10, 5));
console.log("Subtract:", subtract(10, 5));
console.log("Multiply:", multiply(10, 5));
console.log("Divide:", divide(10, 5));
console.log("Modulus:", modulus(10, 5));
// comparision 
// Equal (==)
function isEqual(a, b) {
  return a == b;
}

// Strict Equal (===)
function isStrictEqual(a, b) {
  return a === b;
}

// Not Equal (!=)
function isNotEqual(a, b) {
  return a != b;
}

// Strict Not Equal (!==)
function isStrictNotEqual(a, b) {
  return a !== b;
}

// Greater Than (>)
function isGreater(a, b) {
  return a > b;
}

// Less Than (<)
function isLess(a, b) {
  return a < b;
}

// Greater or Equal (>=)
function isGreaterOrEqual(a, b) {
  return a >= b;
}

// Less or Equal (<=)
function isLessOrEqual(a, b) {
  return a <= b;
}

// Example usage
console.log("Equal:", isEqual(10, 10));
console.log("Strict Equal:", isStrictEqual(10, "10"));
console.log("Greater:", isGreater(15, 10));
console.log("Less:", isLess(5, 10));
console.log("Greater or Equal:", isGreaterOrEqual(10, 10));
console.log("Less or Equal:", isLessOrEqual(8, 10));
// this is logical opratior
// Logical AND (&&)
function logicalAnd(a, b) {
  return a && b;
}

// Logical OR (||)
function logicalOr(a, b) {
  return a || b;
}

// Logical NOT (!)
function logicalNot(a) {
  return !a;
}

// Example usage
console.log("AND:", logicalAnd(true, false));   // false
console.log("OR:", logicalOr(true, false));     // true
console.log("NOT:", logicalNot(true));          // false
console.log("NOT:", logicalNot(false));         // true

function concatStrings(a, b) {
  return a + b;
}

console.log(concatStrings("Hello", " World"));  
// Output: "Hello World"
