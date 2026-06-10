function f(x, fn){
    console.log(x);
    fn();
}

f(10, function execute(){
    console.log("i am calling a high order function");
})