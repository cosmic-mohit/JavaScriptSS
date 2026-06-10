arr = [1,2,3,4,5,6,7,8,9,10]

function oddeven(a){
    return (a % 2 == 0);
}

// filter function basically the elements which 
// satisfies the constrainst inside it

const result = arr.filter(oddeven);
console.log(result);    
