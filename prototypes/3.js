// in case of a function constructor 
// new methods and properties defined on the object itself 
// and not on its prototype


function Product(name){
    this.name = name;

    // now this funtion will not go to product.prototype
    // it will be added to the object itself

    // now if i want to add this display function to product.prototype 
    // then i can manually do it
    this.display = function(){
        console.log(this.name);
    }
}

let p = new Product("iphone");

// adding display function to product.prototype

Product.prototype.display = function(){console.log(this.name)};
// now if i call display function on the object
p.display(); // output : iphone


