/* we use then function that take atmost 2 parameters
   we can also give one parameter as well

we need to function to consume a promise
            ^                       ^
            |                       |
"p.then(fulfillment handler, rejection handler)"

i can name anything to these two function


we can have multiple fulfillment or rejection handler 
.then just register the fulfillment handlers or rejection handlers to the promise


p.then this is how it used, and it is basically used 
to provide functionality after a promise is completed

*/

function getRandomInt(max){
    return Math.floor(Math.random() * max);
}

    function newPromiseWithTimeOut(){
    return new Promise(function executor (resolve, reject){
    console.log("entering executor function");
    setTimeout(function () {
        let num = getRandomInt(10);
        if(num % 2 == 0){
            resolve(num);
        } else{
            reject(num);
        }
    }, 5000);
    console.log("executor function completed");
  });
}

console.log("start");
const p = newPromiseWithTimeOut();
console.log("waiting for promise to complete");
console.log("current value of my promise : ", p);

p
.then(
    function fulfillmentHandler(value){
        console.log("the value of promise inside fulfillment handler is ", value);
        console.log("Promise after being fulfilled : ", p);
    },
    function rejectionHandler(value){
        console.log("the value of promise inside rejection handler is ", value);
        console.log("Promise after being rejected : ", p);
    }
);

