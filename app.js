function calculateSalary(name, salary) {
  let tds = salary * 0.1;
  let inhand = salary - tds;
  return inhand;
}
let inhandSalary = calculateSalary("Prajakta", 50000);
let inhandSalary1 = calculateSalary("Kushil", 60000);
console.log(inhandSalary);
console.log(inhandSalary1);

// Arrow functions
const sum = (a, b) => {
  let result = a + b;
  return result;
};
let addition = sum(5, 10);
console.log(addition);

// Loops
let users = [
  { name: "Prajakta", age: 24 },
  { name: "Kushil", age: 25 },
  { name: "Ankita", age: 23 },
  { name: "Rohit", age: 26 },
  { name: "Sonal", age: 22 },
];
for (let i = 0; i < users.length; i++) {
  if (users[i].age < 24) {
    console.log(users[i].name);
  }
}

// for each loop
let arr = [1, 2, 3, 4, 5];
arr.forEach((n) => {
  console.log(n * n);
});

users.forEach((user) => {
  if (user.age > 24) {
    console.log(user.name);
  }
});
