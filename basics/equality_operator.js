console.log(1 == "1");
console.log("1" == 1); // in both cases convert string to number than compare

console.log(false == "0"); // convert boolean false to 0 than convert "0" to 0 than compare
        //  (0 == " 0") --> (0 == 0) --> true

console.log("1" == {});

console.log(10 - {});
