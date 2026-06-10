/*

Dunder proto:

--> if we want to access product.prototype of a newly created objecte then we can do 
    something like:

    objectName.__proto__

--> and if product.prototype is itseld considered as a object then to access it product.prototype
    we can do something like :

    objectName.__proto__.__proto__ 

*/

function Product(name){
    this.name = name;
}

let p = new Product("h23");

Product.prototype.display = function display() {
    console.log("name of product is : ",this.name);
}

console.log(p.__proto__);