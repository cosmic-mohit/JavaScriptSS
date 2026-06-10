// tostring

console.log("" + 0);
console.log("" + (-0));

console.log("" + []); // convert into empty string
console.log("" + {}); // "" + object gives to object*2 with []

console.log("" +[1,2,3]);

console.log("" + [null, undefined]);

console.log("" + [1,2,null,3,4,5,undefined]);

// toNumber

console.log(0 - "010"); // decimal
console.log(0 - "o10"); 
console.log(5 - "2o1");

console.log(0 - 010); // when a number followed by zero it will be converted into octal number
console.log(0 - 0x2); // hexadecimal
console.log(0 - "0x1");

console.log(1 - []); // 1 [] = 0
console.log([] - 1); // -1

