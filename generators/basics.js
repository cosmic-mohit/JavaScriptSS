/*

Generator functions are great alternative of iterators, as iteratros required some custom imeplementation
--> Generator function does not start its exectution on calling
--> Syntax of generator function --> function* generator

*/

function* fetchNext(){
    console.log("Inside the generator function ");
    yield 1;
    yield 2;
    console.log("Somewhere in the middle");
    yield 3;
    yield 4;
}

// whenever a generator sees a yield it stops the execution then and there 
// return the value written with yield as iterator value and the done status
// will be false if the code is not executed totally or true of reverse
// when we put a return in a generator fn it acts as a final yield and generator will not be executed

const iterator = fetchNext();
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());