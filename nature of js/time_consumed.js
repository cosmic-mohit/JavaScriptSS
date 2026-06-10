function timeConsumingByLoop(){
    console.log("loop starts");
    for(let i = 0; i < 10000000000; i++){
        // Loop to simulate time-consuming task
    }
    console.log("loop ends");
}

function timeConsumingByRuntimeFeature0(){
    console.log("starting timer 0");
    setTimeout(function exec(){
        console.log("timer 0 completed");
        for(let i = 0; i < 100000000; i++){
            // some task
        }
    }, 5000);
}

function timeConsumingByRuntimeFeature1(){
    console.log("starting timer 1");
    setTimeout(function exec() {
        console.log("timer 1 completed");
    } , 0);
}

function timeConsumingByRuntimeFeature2(){
    console.log("starting timer 2");
    setTimeout(function exec() {
        console.log("timer 2 completed");
    } , 200);
}


console.log("hy");

timeConsumingByLoop();
timeConsumingByRuntimeFeature0();
timeConsumingByRuntimeFeature1();
timeConsumingByRuntimeFeature2();
timeConsumingByLoop();

console.log("by");