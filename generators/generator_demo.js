function* fetchNext(){
    const x = 10;
    yield 11; // return a object with value 11 and done as false
    console.log("Entering generator after a yield");
    const y = x + (yield 30);
    console.log("value of y : ",y);
}

const iterator = fetchNext();
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next(8)); // 8 will be the return value for yield 30