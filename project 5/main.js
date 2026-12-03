//Q1
 let num = Number(prompt("Enter number"));
 console.log(num);

//Q2

let num1 = Number(prompt("Enter number"));

if (num1 % 3 === 0 && num1 % 4 === 0) {
  console.log("Yes");
} else {
  console.log("No");
}
//Q3
let num_1 = Number(prompt("Enter first number"));
let num_2 = Number(prompt("Enter second number"));

if (num_1 > num_2) {
    console.log(num_1);
} else {
    console.log(num_2);
}
//Q4
let num4 = Number(prompt("Enter number"));

if (num4 < 0) {
    console.log("negative");
} else {
    console.log("positive");
}

//Q5
let a = Number(prompt("Enter first number"));
let b = Number(prompt("Enter second number"));
let c = Number(prompt("Enter third number"));

let max = a;
let min = a;

if (b > max) {
    max = b;
}
if (c > max) {
    max = c;
}

if (b < min) {
    min = b;
}
if (c < min) {
    min = c;
}

console.log("Max element = " + max);
console.log("Min element = " + min);

// Q6
let num6 = Number(prompt("Enter number"));

if (num6 % 2 === 0) {
    console.log("even");
} else {
    console.log("odd");
}

//Q7
let ch = prompt("Enter character").toLowerCase();

if (ch === "a" || ch === "e" || ch === "i"|| ch === "o"||  ch === "u") {
    console.log("vowel");
} else {
    console.log("consonant");
}

//Q8
let num8 = Number(prompt("Enter number"));

for (let i = 1; i <= num8; i++) {
    console.log(i);
}
//Q9
let num9 = Number(prompt("Enter number"));

for (let i = 1; i <= 12; i++) {
    console.log(num * i);
}

//Q10
let num10 = Number(prompt("Enter number"));

for (let i = 1; i <= num; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}
