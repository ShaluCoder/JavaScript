//let
//const
//var --- old,no longer used these days

//variable is a container that stoes the value

let x = 100;
let y =50;

let sum = x+y;
console.log(sum);

let price = 10.99;
let age = 25;
let firstName = "Shalu";

//console.log(firstName + " is " + age + " years old ");
//concanate
console.log(firstName + " is " + age + " years old ");

//template literals
console.log(`${firstName} is ${age} years old`);

//typeof

console.log(typeof firstName);
console.log(typeof age);
console.log(typeof price);


let z = "123";
console.log(typeof z); //string

console.log(typeof z - firstName); //Nan

// Boolean --flag  --true or false
let isOnline = true;
console.log(`shalu is online : ${isOnline}`);

//use js to add content inside the html document

let name = "shalu";
let section = "7b";
let course = "course mca"
document.getElementById("p1").textContent = name;
document.getElementById("p2").textContent = section;
document.getElementById("p3").textContent = course;


