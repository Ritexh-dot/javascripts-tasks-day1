//Task 1: Variable and template literals
const firstname = "Ritesh";
const lastname = "Chulyadya";
console.log(`Hello, ${firstname} ${lastname}!`);



//Task 2: Let and const
{
  let x = 10;
  const y = 20;
  console.log( x, y); 
}

console.log(x);  // ReferenceError: x is not defined
console.log(y);  // ReferenceError: y is not defined



//Task 3: Arrow functions
const greet = () => {
 let name = "Ritesh"
 return `Hello, ${name}!`
}
let result = greet()
console.log(result)



// Task4: Arrow function with multiple parameters
const multiply = (a,b)=>a*b
let res= multiply(8,4)
console.log("Multiplication: ", res)



//Task 5: Object destructuring
const person = {
  name: "Ritesh",
  age: 20,
  country: "Nepal"
}
const {name, country} = person
console.log("NAME: ", name)
console.log("COUNTRY: ", country)



//Task 6: Array destructuring
const nums = [10, 20, 30, 40];
const [first, second] = nums;
console.log(first);
console.log(second);



// Task7: Default Parameters
const sayHello = (name= "Guest") =>{
    return `Hello, ${name}!!`
}
console.log(sayHello())
console.log(sayHello("Ritesh"))



// Task 8: Rest Operator (Sum of Numbers)
function sumAll(...numbers) {
    return numbers.reduce((sum, n) => sum + n, 0);
}
console.log(sumAll(1, 2, 3, 4)); // 10



// Task 9: Spread Operator with Arrays
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];
console.log(arr2);



//Task 10: Merge and Destructure Objects
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };

const mergedObj = { ...obj1, ...obj2 };

const { a, d } = mergedObj;
console.log(a, d);