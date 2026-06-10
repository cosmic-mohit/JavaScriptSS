/*
An iterator in JavaScript is an object that provides a way to access elements of a collection (like an array) one at a time.
It follows a standard protocol called the Iterator Protocol.

An iterator is a object that has two properties:

 {
      value : actual  value that we fetch using .next()
      done : status of the whole execution 
   
   we can directly use .next() function to get this value
 }


-- Iterator and generator both are native to js to execute synchronously

Java script gives the functionality of iterator like as :

it = arr[Symbol.iterator]()


*/


function fetchNext(array){
    let idx = 0;
    function next(){
        if(idx == array.length){
            return {value : undefined, done : true};
            console.log("array index out of bound");
        }
        const nextElement = array[idx];
        idx++;
        // return nextElement;
        return {value : nextElement, done : false};
    }
    return next;
}


let arr = [22,13,47,99,1,0,33]
const autofetcher = fetchNext(arr);
console.log(autofetcher());
console.log(autofetcher()); // Call the iterator function
console.log(autofetcher());
console.log(autofetcher());
console.log(autofetcher());
console.log(autofetcher());
console.log(autofetcher());
console.log(autofetcher());