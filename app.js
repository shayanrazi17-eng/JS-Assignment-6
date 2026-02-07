// 1
// function tme (){
//     var date = new Date();
//     return date
// }
// var getTime = tme();
// document.writeln(getTime)


// 2
// function greeting(firstName, lastName){
//     alert(`${firstName} ${lastName} Welcome`)
// }
// greeting(prompt("Enter first name:"), prompt("Enter last name:"));


// 3
// function sum(a, b){
//     return a + b;
// }
// var getValue = sum(parseFloat(prompt("Enter num 1:")), parseFloat(prompt("Enter num 2:")));
// document.writeln(getValue)


// 4
// function go(num1, num2, op){
// if(op === "+"){
//     return num1 + num2
// }
// else if(op === "-"){
//     return num1 - num2
// }
// else if(op === "*" || op === "x"){
//     return num1 * num2
// }
// else if(op === "/"){
//     return num1 / num2
// }
// else if(op === "%"){
//     return num1 % num2
// }
// }
// var getValue = go(parseFloat(prompt("Enter num 1")),parseFloat(prompt("Enter num 2")), prompt("Eter operator"));
// document.writeln(getValue)


// 5
// function square(num) {
//         return num * num;
//     }

//     var result = square(10);
//     document.writeln(`Square is: ${result}`);


// 6
// function factorial(num) {
//         var fact = 1;

//         for (var i = 1; i <= num; i++) {
//             fact = fact * i;
//         }

//         return fact;
//     }

//     var result = factorial(5);
//     document.writeln(`Factorial is: ${result}`);


// 7
// function showCounting(start, end) {
//         for (var i = start; i <= end; i++) {
//             document.writeln(`${i} <br>`);
//         }
//     }

//     showCounting(10, 100);


// 8
// function calculateHypotenuse(base, perpendicular) {

//         function square(num) {
//             return num * num;
//         }

//         var hypotenuse = Math.sqrt(
//             square(base) + square(perpendicular)
//         );

//         return hypotenuse;
//     }

//     var result = calculateHypotenuse(5, 5);
//     document.writeln(`Hypotenuse is: ${result}`);


// 9
/*
function areaOfRectangle(width, height) {
        return width * height;
    }

//     // i. Arguments as values -------->
    var area1 = areaOfRectangle(5, 15);
    document.writeln(`Area (Arguments as values): ${area1} <br>`);

//     // ii. Arguments as variables ------------>
    var w = 5;
    var h = 15;
    var area2 = areaOfRectangle(w, h);
    document.writeln(`Area (Arguments as variables): ${area2}`);
*/


// 10
// function isPalindrome(str) {
//     var reversed = "";

//     for (var i = str.length - 1; i >= 0; i--) {
//         reversed += str[i];
//     }

//     if (str === reversed) {
//         return (`The string is a palindrome`)
//     }
//     else {
//         return (`The string is not a palindrome`)
//     }

// }
// var result = isPalindrome("SHE");
// document.writeln(result)


// 11
// function titleCase(str) {
//     var words = str.split(" ");
//     var result = "";
//     for (var i = 0; i < words.length; i++) {
//         var word = words[i];
//         result += (`${word.charAt(0).toUpperCase()}${word.slice(1)} `);
//     }
//     return result;
// }

// var get = titleCase("karachi university");
// document.writeln(get)


// 12 , 13 & 14 Remaining



