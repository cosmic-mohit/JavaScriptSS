
function square(el){
    return el*el;
}

function cube(x){
    return x*x*x;
}

function isEvenOrOdd(ele){
    if(ele % 2 == 0){
        return "Even";
    }
    else{
        return "Odd";
    }
}

const arr = [1,2,3,4,5];
const result = arr.map(square);     
console.log(result);

const cube_of_x = arr.map(cube);
console.log(cube_of_x);

const evenodd = arr.map(isEvenOrOdd);
console.log(evenodd);

function print(element, idx){
    return `Element at index ${idx} is : ${element}`;
}

const newArr = [14,2,9,0,3,2];
const ans = newArr.map(print);
console.log(ans);

function customMapper(arr, func){
    let result = [];
    for(let i = 0; i < arr.length; i++){
        result.push(func(arr[i], i));
    }
    return result;
}

const value = customMapper(newArr, print);
console.log(value);