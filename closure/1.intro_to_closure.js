// closure --> closing over values --> symoblic to remember the scope of the variables


// Definition --> when a function remembers its lexical scope even when the function
//                is executed outside the global scope

function process() {
    let i = 0;
    function innerProcess() {
        i += 1;
        return i;
    }
    return innerProcess;
}

let x = process();

let obj = {func : x};
console.log(obj);
// console.log(obj.func());
// console.log(obj);
// console.log(obj.func());


// console.log(x);
