function gun(){
    var teacher = 'mohit';
    content = 100; // when a var has not been intialized solely in any scope it will take the global scope and be 
                // available across all the code snippet
                // this only works when we are assining the value
    console.log(teacher);
}

function run(){
    var myname = 'homielander';
    console.log(myname);
}

console.log(content); // it will give reference error
gun();
run();
