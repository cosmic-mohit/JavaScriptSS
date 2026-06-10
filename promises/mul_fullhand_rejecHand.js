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
    function fulfillmentHandler1(value){
        console.log("the value of promise inside fulfillment handler 1 is ", value);
        console.log("Promise after being fulfilled : ", p);
    },
    function rejectionHandler1(value){
        console.log("the value of promise inside rejection handler is 1 ", value);
        console.log("Promise after being rejected : ", p);
    }
);

p
.then(
    function fulfillmentHandler2(value){
        console.log("the value of promise inside fulfillment handler 2 is ", value);
        console.log("Promise after being fulfilled : ", p);
    },
    function rejectionHandler2(value){
        console.log("the value of promise inside rejection handler 2 is ", value);
        console.log("Promise after being rejected : ", p);
    }
);

console.log("ending......");

for(let i = 0; i < 10000000000; i++){};

// if i will write here a big for loop that will take up t0 5sec then the promise inside settimeout
// have to wait inside callback queue to get executed as the global code is there to be executed first