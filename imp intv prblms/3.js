console.log("hello world");

for(let i = 0; i < 3; i++){
    setTimeout(function exec() {
        console.log("inside 1st for loop");
    }, 10);
}

for(let i = 0 ; i < 10000000000; i++){
    // some task
}

console.log("ended");


// the conclusion of all the three piece of code is that

// the asynchronours piece of code can not hamper the global flow of code
// no matter it execute before the main code only its status is to be saved in event queue