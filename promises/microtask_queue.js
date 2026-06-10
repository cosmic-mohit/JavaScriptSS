/* no matter whether there is sync piece of code in promise
   or async, the then functions like fulfillment handlers
   or rejection handler will not be executed immediately 
   
---> Once the state of promise changes the handlers goes inside
     microtask queue and wait for the event loop to show them a signal
     signal---> that there is nothing left in the call stack
                and all the global piece of code is executed
   
*/

//  when there is scenario that all the global code is executed but some callback are wating
//  either in callback queue and microtask queue then which one to prirotize, in this case
//  the event loop prioritize the microtask queue 


// as in code below a settimeout function is executed as it will w8 in callbacck queue
// therefore it will be executed in the last


// functions like .than and .catch are promise callback function
   
function creatPromise(){
    return new Promise(function executeor(resolve, reject){
        console.log("Resolving the promise");
        resolve("Done");
    });
}

setTimeout(function(){
    console.log("Timer completed");
}, 0);

let p = creatPromise();
p.then(
    function fulfillmentHandler(value){
        console.log("Promise resolved with value : ",value);
    },
    function rejectionHandler(){}
);

console.log("Ending");