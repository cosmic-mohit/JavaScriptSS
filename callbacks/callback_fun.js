function fun(x, fn){
    for(let i = 0; i < x; i++){
        console.log(i);
    }
    fn();
}

// The function that take another function as argument
// is a high order funtion

// The function that we pass as an argument
// to the high order function is a callback function

fun(10, function exe(){
    console.log("i am executed");
})