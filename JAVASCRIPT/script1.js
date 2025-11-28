// // techinques of the js output differnet method
// let heading=document.getElementById("heading");
// let newText=" well come yasi this is textHtml innner";
// heading.innerHTML=newText;
// // this alert box show on web page
// alert(" this spy notification by developers");

// // this old version write only not use the new lien and end line
// document.write(" <br> this is write on the browsor direct with out newline ")
// document.write(" <br> this is write on the browsor direct with out newline ")
// document.write(" <br> this is write on the browsor direct with out newline ")
// // document show on the write on hte website devleeoper you can add the new line at end 
// document.writeln("  this writeln documnets");
// document.writeln(" this writeln documnets");
// document.writeln("  this writeln documnets");
// document.writeln(" this writeln documnets");
// // show ob the console 
// console.log( " show work fine on the console ");


// // use the string as use backticks and double qouat and also single quot
// console.log( `yaschila u can use backtiks`);
// console.log(`yaschila u can use backticks`);
// let name = "Yaschilal";
// console.log(`Hello, ${name}! Welcome to JavaScript.`);
//  // songle quotes
//  console.log('This string uses single quotes');
// console.log('He said, "JavaScript is powerful!"');
// // double qconsole.log("This string uses double quotes");
// console.log("It's easy to include single quotes here");


//  /*Category	Data Types	Mutable?
// Primitive	Number, String, Boolean, Undefined, Null, BigInt, Symbol	❌ Immutable
//  Non‑Primitive	Object, Array, Function	✅ Mutable*/

//  // mathmatical operation 
//  // inside the function 
//  function sum(a ,b){
//     let c=a+b;
//     console.log( "sume is =",c);
//  }
// sum(20,45);
// function minuse(x,y)
// {
// let g=x+y;
// return g;
// }
// console.log("the minus is out sid the function",(30,21));

// // this is divsion fucntion 
// function division( b,g)
// {
//     let f=b/g;
//     console.log("this divsion",f);
// }
// division(40,5);



// // if else
//     let x=40;
// if(x%2==0)
// {
//     console.log( "x is an evne numbers");
// }
// else {
//     console.log( " x is odd numbrs")
// }
// // loop for
//  let sum1 =0;
//  for (let index = 0; index <80; index++) {
//      sum1 = sum1+index;
    
    
//  }
//  console.log(" the some of  zero up to 80" ,sum1);
 
//  console.log(" the some of  zero up to 80" +sum1);


 

//  // 
//  let result=parseInt(prompt(" eneter result value ?"));
//  if(result>90){
// console.log("A");

//  }
//  else if(result>80){
//     console.log("B");
    
//  }
//  else if(result>70)
//  {
//     console.log("C");
    
//  }
//  else if(result>60){
//     console.log("D");
    
//  }
//  else{
// console.log( "F")
//  }


// let element;
// console.log(naturalN[0])
// console.log(naturalN[1])
// console.log(naturalN[2])
// console.log(naturalN[3])
// console.log(naturalN[3])
// console.log(naturalN[4])
// for loop diplay

// let naturalN=[1,2,3,4,5,6,7];

// naturalN.push(12);
// let natural=naturalN.pop()
// console.log(natural)
//  let element;
// for (let index = 0; index <  naturalN.length; index++) {
//     element =  naturalN[index];
//     console.log(element)
// }

// // shfit with unshift
// let abe=[1,2,3,4,5]
// abe.unshift(0)
// console.log(abe);
// abe.shift()
// console.log( abe)
 

// let matrix = [];
// for (let i = 1; i <= 12; i++) {
//     let row = [];
//     for (let j = 1; j <= 12; j++) {
//         row.push(i * j); // multiplication table
//     }
//     matrix.push(row);
// }

// console.table(matrix); // nice formatted table in console

function add(a,b){
let c= a+b;
console.log( " the  sum of =",c)
 }
function add1(a,b){
let c= a+b;
document.getElementById("result").innerText=  "the  sum of ="+c;
 }

let go=document.getElementById("add");

go.addEventListener("click",function(){
    add(40,60);
});
console.log( "yaschilal");


let go1 = document.getElementById("add1");
go1.addEventListener("click", function() {
  let a = parseInt(document.getElementById("num1").value);
  let b = parseInt(document.getElementById("num2").value);
  if (isNaN(a) || isNaN(b)) {
    document.getElementById("result").innerText = "⚠️ Please enter valid numbers.";
  } else {
    add1(a, b);
  }
});
