// console.log(name);
console.log(name2);
let name = 'kanak'; // if the name is assigned with let  and accessed before initialization it will throw a error
var name2 = 'mohit'; // but if it is assigned with var it'll not


function fun(){
    console.log(name2);
}

fun();
console.log(name);