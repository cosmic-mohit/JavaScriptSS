let x = setInterval(function() {console.log("one")}, 5000);
let y = setInterval(function() {console.log("second one")}, 5000);


// inside a browser or vs code environment set interval return a interval i.e a number
// but tha same interval id is a object inside node environment

console.log(x,y);

clearInterval(x);
clearInterval(y);