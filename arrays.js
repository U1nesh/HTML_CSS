let fruits = ["Apple", "Banana", "Cherry"];
console.log("Initial Array:", fruits); 

console.log("\n--- Using push() ---");
let newLengthPush = fruits.push("Date");
console.log("Array after push:", fruits);
console.log("New length after push:", newLengthPush);

console.log("\n--- Using pop() ---");
let removedItemPop = fruits.pop();
console.log("Array after pop:", fruits);
console.log("Item removed by pop:", removedItemPop);

console.log("\n--- Using unshift() ---");
let newLengthUnshift = fruits.unshift("Grape");
console.log("Array after unshift:", fruits);
console.log("New length after unshift:", newLengthUnshift);

console.log("\n--- Using shift() ---");
let removedItemShift = fruits.shift();
console.log("Array after shift:", fruits);
console.log("Item removed by shift:", removedItemShift);
