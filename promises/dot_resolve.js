function f(){
    return new Promise(function exe(res, rej){
        return res("done");
    });
}

let x = Promise.resolve("done"); 
console.log(x);
let y = f();
console.log(y);


//  the function f and variable x is going to work same 