function swap(arr, i, j){
    let temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
}

arr = [1,0,1,1,0,0,1];

let i = 0;
let j = arr.length - 1;

while(i < j){
    if(arr[i] == 0){
        i++;
    }
    else if(arr[i] == 1){
        swap(arr, i, j);
        j--;
    }
}

console.log(arr);