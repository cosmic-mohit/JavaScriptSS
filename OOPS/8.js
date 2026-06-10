/*

Prototypes :

In JavaScript, prototypes are a fundamental feature that allows objects to  inherit 
properties and methods from other objects. Every JavaScript object has a prototype,
which is another object from which it can inherit properties and methods.

Key Points:

Inheritance: When you create a new object, it can inherit properties and methods from its prototype.
             This allows for code reuse and a more organized structure.

Prototype Chain: When you try to access a property or method on an object, JavaScript first looks at
                 the object itself. If it doesn't find it, it looks at the object's prototype, and 
                 then the prototype's prototype, and so on, until it reaches the end of the chain 
                 (usually Object.prototype).

Constructor Functions: When you create a constructor function, the objects created from that function 
                       inherit from the constructor's prototype.

*/


function Product(name){
    this.name = name;
}

let p = new Product("H2R");

// as prototype is also a property of a object so we can directly access 
// this property using dot operator and in prototype we are calling a fn display
// so this display function will be attached to new product p after product is already created


// and prototype is also a object that has another prototype, prototype chain 😪


// and also the display is the custom method that we are defining
Product.prototype.display = function () {console.log("Product name : ",this.name)};
// we create a class and then we create a new value and attached it to its prototype
Product.prototype.makichoo = function () {console.log("is product ki to maa hi chud gyi guru :",this.name )}

// as we define the display fun after creating the product p, but with help of prototype
// so it will share the display behaviour with each instance of product class
p.display();
p.makichoo();