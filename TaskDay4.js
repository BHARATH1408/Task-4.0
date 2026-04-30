// Task 1: Array Basics

let scores = [10, 20, 30, 40, 50];
console.log(scores[0]); 
console.log(scores[scores.length - 1]); 
console.log(scores.length);


// Task 2: Push & Pop

let steps = [1, 2, 3];
steps.push(4, 5); 
steps.pop();      
console.log(steps);


// Task 3: Includes Check

let skills = ["html", "css", "javascript", "react"];
console.log(skills.includes("javascript"));

let employees = [
    {name: "A", salary: 10000}, 
    {name: "B", salary: 50000}, 
    {name: "C", salary: 30000}
];


// Task 4: Filter Salaries

let richEmp = employees.filter(e => e.salary > 20000);
console.log(richEmp);


// Task 5: Map Names

let empNames = employees.map(e => e.name);
console.log(empNames);


// Task 6: Reduce Sum

let totalPayroll = employees.reduce((total, e) => total + e.salary, 0);
console.log(totalPayroll);


// Task 7: Remove Duplicates

let duplicateNums = [1, 2, 2, 3, 4, 4, 5];

let uniqueNums = duplicateNums.filter((item, index) => {
    return duplicateNums.indexOf(item) === index; 
});

console.log(uniqueNums);


// Task 8: Find Largest

let prices = [10, 200, 5, 90];

let maxPrice = prices.reduce((max, current) => {
    return current > max ? current : max;
}, prices[0]);

console.log(maxPrice);


// Task 9: Reverse 

let word = "hello";
let reversed = word.split("").reverse().join("");

console.log(reversed);


// Task 10: Group by Salary

let staff = [{name: "A", salary: 10000}, {name: "B", salary: 50000}, {name: "C", salary: 10000}];
let salaryGroups = staff.reduce((acc, person) => {
    let key = person.salary;
    if (!acc[key]) {
        acc[key] = [];
    }
    acc[key].push(person.name);
    return acc;
}, {});

console.log(salaryGroups);


// Task 11: Flatten Array

let nestedData = [1, [2, [3, [4]]]];
let flatData = nestedData.toString().split(",").map(Number);
console.log(flatData);


// Task 12: Descending Sort
let ratings = [5, 2, 9, 1];
ratings.sort((a, b) => b - a);
console.log(ratings);


// Task 13: Second Largest
let points = [10, 50, 20, 40];
points.sort((a, b) => b - a); 
console.log(points[1]);


// Task 14: Count Characters
let sentence = "aabbccdde";
let charCount = {};

for (let letter of sentence) {
    charCount[letter] = charCount[letter] ? charCount[letter] + 1 : 1;
}

console.log(charCount);