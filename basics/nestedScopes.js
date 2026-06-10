function fun(){
    var x = 10;
    function gun(){
        var y = 10;
        console.log(x);
        console.log(y);
    }
    gun();
    console.log(x);
    console.log(y);
}

// fun();

// const x = 10;
// if(x > 1){
//     x = 100; // this wil throw wrong assignment error
// }
// console.log(x);