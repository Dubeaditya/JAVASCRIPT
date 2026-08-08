const name = "Aditya dubey";
const city = "Baskhari";

let age = 20;

let x = 10;
// let x = 20;      Gives error 

console.log(value);        // undefined 
var value = 10;


const array = [24, 27, 29];
array[0] = 25;

// console.log(val);        // Reference Error : Cannot access 'val' before initialization
// let val = 10;
array[3] = 31;

for(let i = 0 ; i<= 3 ; i++){
    console.log(array[i]);
}


//typeof function is used to check type of variable 
console.log(typeof array);
console.log(typeof 99);
console.log(typeof "Aditya");
console.log(typeof true);
console.log(typeof 'dubey');
console.log(typeof 12323323342123232134141441n);
console.log(typeof function greet(){});
console.log(typeof null);
console.log(typeof null === 'object');


//Auto Conversion ....
console.log("5" + 1);   // String -> 55
console.log("5" - 1);   // Number -> 4
console.log(true + 1);  // 2
console.log(null + 1);  //1
console.log(undefined + 1);  //NaN


//Truethy and falsy values ...
//Falsy Values :- false , 0 , "", null, undefined , NaN
//Truthy Values :- "0" ,"false", [], {}, function() {}, Everything else truthy 
//Ex:-
if(0){
    console.log("Runs");
}
console.log(true + false);

function isempty(value){
    return value === null || value === undefined || value === "";
}
isempty("");  // true

let a = 10 ; b = 20;
console.log(a+b);
console.log(a%b);
console.log(a-b);
console.log(a/b);
console.log(a**b);

console.log(true + false );  //1
console.log(!!"Shreyans");   //true

// //Using Logical operator 
// let age = 23; hasVote = true ;
// if(age >= 18 && hasVote){
//     console.log("Can Vote now ");
// }


let operator = "+";
//Creating a Calculator using switch case 
function calc(a, operator , b){
    let result ;
    switch (operator){
        case "-" : result = a - b;
        break;
        case "/" : result = a / b;
        break;
        case "*" : result = a * b;
        break;
        case "+" : result = a + b;
        break;
        default : result = "Invalid Operator ";
    }
    return result ;
}
console.log(calc(10, "+" , 20));

let users = {name : "Aditya " , age : 20};
for(let key in users){
    console.log(key ,":" , users[key]);
}