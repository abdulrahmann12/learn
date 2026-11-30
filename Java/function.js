// Function to increment counter
function add() {
  let counter = 0;
  counter += 1;
  return counter;
}

let x= 0;
// Call add() 3 times
x = add();
x = add();
x = add();

console.log(x);
// The counter should now be 3. But it is 1.
