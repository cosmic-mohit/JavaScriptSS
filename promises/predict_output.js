console.log("start");

setTimeout(function timer1(){
    console.log("inside timer 1")
},0);

for(let i = 0; i < 10000000000; i++) { 
    // some task
}

let x = Promise.resolve("my promise");

x
.then(
    function promisevalue(value){
        console.log("whose promise ? : ",value);
    }
)

setTimeout(function timer2(){
    console.log("inside timer 2");
},0);

console.log("end");