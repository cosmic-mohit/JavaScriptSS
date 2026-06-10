function getRandomInt(max){
    return Math.floor(Math.random() * max);
}

function newPromiseWithLoop(){
    return new Promise(function executor(resolve, reject){
        for(let i = 0; i < 10000000000; i++){}
        let num = getRandomInt(10);
        if(num % 2 == 0){
            // if the num is even we fullfill the promise
            resolve(num);
        } else{
            // if the num is odd we will reject the promise
            reject(num);
        }
    });
}

//  in this code the control flow will w8 for the loop to be executed as
//  it is native to js and then the promise will be returned

let x = newPromiseWithLoop();

console.log(x);
