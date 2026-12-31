// ===========Master Logic Building Questions================

// Q.1: Take a number and print whether it's positive , negative or zero

let age = prompt("enter your age: ")
    if(age > 0){
        console.log("That is positive number");
    }else if(age < 0){
        console.log("That is negative number");
    }else{
        console.log("That is zero");
    }

// short form to solve above question using ternary operator
let num1 = prompt("enter a value")
let value = num1 > 0 ? "positive" : num1 < 0 ? "negative" : num1 == 0 ? "zero": "hii";
console.log(value);

// Q.2: check if a number is even or odd

const num2 = prompt("enter a number : ");
if (num2%2 == 0){
    console.log("This number is even");
}else if(num2%2==1){
    console.log("This number is odd");
}else{
    console.log("this is not a number");
}

// the short method of above question

const getNumber = prompt("please enter a number");
const checkNumber = getNumber%2==0 ? "This number is even"
                 :getNumber%2==1 ? "This number is odd"
                 : "This is not a number";
console.log(checkNumber);

// Q.3: check if a number is divisible by 5

const dividedNumber = prompt("enter a number: ");
if(dividedNumber%5==0 && dividedNumber%3==0){
    console.log("this number is divisible by both 3 and 5");
}else if(dividedNumber%5>0 & dividedNumber%3>0){
    console.log("this number is not divisible by both 3 and 5");
}else{
    console.log("something went wrong");
}

// Q.4: check if a given year is a leap year

const year = prompt("enter a year: ");
if(year%4==0){
    console.log("this year is leap year");
}else if(year%4 > 0){
    console.log("this year is not leap year");
}else{
    console.log("this is not any year");
}

// Q.6: Take two numbers and print the larger one

const a = Number(prompt("value of a: "));
const b = Number(prompt("value of b: "));

if(a<b){
    console.log("b is the largest one");
}else if(a>b){
    console.log("a is the largest one");
}else if(a==b){
    console.log("both number is same");
}else{
    console.log("something went wrong");
}

// Q.7: Take three numbers and print the largest 

const x = Number(prompt("value of x is: "));
const y = Number(prompt("value of y is: "));
const z = Number(prompt("value of z is: "));

if(x > y && x > z){
    console.log("x is the largest number");
}else if(y > x && y > z){
    console.log("y is the largest number");
}else if(z > x && z > y){
    console.log("z is the largest number");
}else{
    console.log("something went wrong!!");
}

// Q.8: Take a character and check it's a vowel or consunent

let input = prompt("Enter a character: ");

if (input === null || input.trim() === "") {
    console.log("Your input is empty. Please enter something.");

}else if (input.length > 1) {
    if (!isNaN(input)) {
        console.log("This is a number, not a character.");
    }else {
        console.log("Please enter only one character.");
    }
}else if (!isNaN(input)) {
    console.log("This is a number, not a character.");
}else if (
    input === "@" ||
    input === "#" ||
    input === "$" ||
    input === "%"
) {
    console.log("This is not a valid character.");
}else {
    let char = input.toLowerCase();

    if (
        char === "a" ||
        char === "e" ||
        char === "i" ||
        char === "o" ||
        char === "u"
    ) {
        console.log("It is a vowel.");
    }
    else {
        console.log("It is a consonant.");
    }
}  

// Q.9:  Take a character and check whether it's uppercase, lowercase, a digit , or a special character

let userInput = prompt("Enter a character: ");

if(userInput === null || userInput.trim() === ""){
    console.log("Your input is Empty.Please enter a character!!");
}else if(userInput.length > 1){
    console.log("Please enter only one character");
}else if(userInput >= "A" && userInput <= "Z"){
    console.log("This is a UPPERCASE character");
}else if(userInput >= "a" && userInput <= "z"){
    console.log("This is a lowercase character");
}else if(userInput >= 0 && userInput <= 9){
    console.log("This is a digit");
}else{
    console.log("It is a special character");
}