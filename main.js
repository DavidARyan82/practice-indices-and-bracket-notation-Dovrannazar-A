// Task 1: Create a multi-dimensional array
let library = [
  ["Book1", "Book2", "Book3"],
  ["Book4", "Book5", "Book6"],
  ["Book7", "Book8", "Book9"]
];

// Task 2: Access and log all elements using bracket notation with numbers
console.log(library[0][0], library[0][1], library[0][2]);
console.log(library[1][0], library[1][1], library[1][2]);
console.log(library[2][0], library[2][1], library[2][2]);

// Task 3: Access and log all elements using variables as indices
for (let row = 0; row < library.length; row++) {
  for (let item = 0; item < library[row].length; item++) {
    console.log(library[row][item]);
  }
}

// Task 4: Print all items on the second shelf
for (let item = 0; item < library[1].length; item++) {
  console.log("Second Shelf Item:", library[1][item]);
}