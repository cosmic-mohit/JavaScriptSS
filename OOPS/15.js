/*

freeze and seal

freeze : neither we can add new property nor update the exist one
seal : we can not add new properties but we can update the exist one

*/

let obj1 = {
    x : 20,
    y : 65
}
Object.freeze(obj1);

obj1.x = 45;
console.log(obj1);


let obj2 = {
    x : 2,
    y : 5
}

Object.seal(obj2);

obj2.z = 5;
console.log(obj2);
obj2.x = 6999999;
console.log(obj2);