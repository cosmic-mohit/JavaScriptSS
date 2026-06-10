function timeConsumingByLoop(){
    console.log("loop starts");
    for(let i = 0; i < 10000000000; i++){
        // if in some case it takes less than 5 seconds as mentioned in runtimefeatue
        // its not like that runtime feature will be executed, the flow remains synchronours

        /* we do not pause a synchronous piece of code
        
        so when a particular run time task in done it sends in track to eventqueue

        Event loop : it is a infinite loop and it basically ensure if the call stack is 
                    empty or not and also assure that no global code is left

        Event queue : it can not be executed immediately can only be executed iff
                      the call stack is empty and no globe code is left to be executed

        event loop basically check that if the call stack is emptpy or no global piece
        of code is left to be executed and than it will take a callback from eventqueue
        and put it into callstack for further execution
        */
    }
    console.log("loop ends");
}

function timeConsumingByRuntimeFeature(){
    console.log("starting timer");
    setTimeout(function exec() {
        console.log("timer completed");
    } , 10000);
}

console.log("hy");

timeConsumingByLoop();
timeConsumingByRuntimeFeature();
timeConsumingByLoop();

console.log("by");