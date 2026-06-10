class Product{
    constructor(n){
        this.name = n;
    }

    // member function
    // as this is a class wo i have used member function for new functionalities
    // and this will be available on product.prototype
    display(){
        console.log(this.name);
    }
}


let p = new Product("iphone");

p.display();
console.log(Product.prototype);
console.log(p);
