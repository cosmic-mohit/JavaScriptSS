console.log("my roll no is "+331);
let roll_no = 331;
console.log(`my roll no is ${roll_no}`);
let obj = {};

console.log("obj is",obj); // print value of obj
console.log("obj is "+obj); // convert obj into string which will return [object, object] due to toString function
console.log(`obj is ${obj}`); // same her obj will be converte into string


console.log(1 < 2 < 3); // (1 < 2) -> true -> 1 --> (true < 3) -> (1 < 3) --> true
console.log(3 > 2 > 1); // (3 > 2) -> true -> 1 --> (true > 1) -> (1 > 1) --> false