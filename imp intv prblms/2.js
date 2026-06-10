console.log("hello world");

setTimeout(function exec(){
    console.log("time completed");
}, 20000);

for(let i = 0; i < 10000000000; i++){
    //  some task
}

console.log("execution ended");