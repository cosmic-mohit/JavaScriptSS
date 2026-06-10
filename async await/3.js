// custom implementation of map

let arr = [1,2,3,4];

function myMap(arr, fn){
    let result = [];
    for(let i = 0; i < arr.length; i++){
        result.push(fn(arr[i]));
    }
    return result;
}

console.log(myMap(arr, function g(element){
    return element**2; 
}))

// advantage of callback function

//--- we can decide what should be the implementation during the runtime
//--- if a callback function takes another function as argument then it will be considered as HOF

