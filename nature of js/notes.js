// java script is synchronous in nature
// and is single threaded


// By default, JavaScript is synchronous and single-threaded,
//  meaning it executes code line by line, in order, 
//  and only moves to the next instruction after the current one is completed.

// console.log("Step 1");
// console.log("Step 2");
// console.log("Step 3");

// output :

// Step 1
// Step 2
// Step 3

// js only waits for the known natives like if i run a loop 10000000 it will take 
// time to execute it but if i execute fn like settimeout for 5000ms it will not
// wait for that and execute the next line bcz its not native to js
// these functions are provided by the runtime to js 

// for(let i = 0; i < 10000000; i++){
//     //wait
// }

console.log("hy");


// this will execute taking no time as it is running in node environment
 

console.log("by");