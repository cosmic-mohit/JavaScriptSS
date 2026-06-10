const arr = [1,33,2,6,7,8];

// sb moral of the story is that, sort is a high order funtion that takes 
// anothe funciton as argument and the default argument function of sort
// is a compartor function that sort given input lexiographically

arr.sort(function(a, b){
    // if a < b ==> a - b ==> -ve ==> false ==> so b will be place before a
    // if a > b ==> a - b ==> +ve ==> true ==> a will be placed before b 
    return a - b;
})

console.log(arr);