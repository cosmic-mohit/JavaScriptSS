function getRandomInt(max){
    return Math.floor(Math.random() * max);
}

    function newPromiseWithTimeOut(){
    return new Promise(function executor (resolve, reject){
    setTimeout(function () {
        let num = getRandomInt(10);
        if(num % 2 == 0){
            resolve(num);
        } else{
            reject(num);
        }
    }, 10000);
  });
}

// but in this case the webapi settimeout is not native to js
// therefore js will ask runtime environment to execute it, it 
// will no w8 for it and will return promise immediately


// we can pass multiple args in resolve or reject function but 
// they will take first arg as the value of promise only



// we can call resolve and reject as many times we want but once the state
// of promise changed then the value of promise can not be updated

let y = newPromiseWithTimeOut();

console.log(y);