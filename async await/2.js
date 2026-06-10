// there is no default implementation of .map() function in js
// and it expects a callback function as an argument

let arr = [1,2,3,4];

arr.map(function(x){
    return x;
})

arr.map(function(x){
    return x;
})
// (4) [1, 2, 3, 4]

arr.map((num) => {
    Math.sqrt(num);
})
// (4) [undefined, undefined, undefined, undefined]

arr.map((num) => {
    return Math.sqrt(num)
})
// (4) [1, 1.4142135623730951, 1.7320508075688772, 2]