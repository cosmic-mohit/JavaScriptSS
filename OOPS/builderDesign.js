// 🔹 What is a Builder in JavaScript?
//      A Builder in JavaScript refers to a design pattern used to construct complex 
//      objects step by step while keeping the creation process flexible and readable.

// 🔹 Why Use the Builder Pattern?
//      Avoids long constructor parameters
//      Makes object creation more readable
//      Useful for creating complex objects with many optional properties


class Product{
    constructor(builder){
        this.name = builder.name;
        // validating the price if it is negative then throw an error
        if(builder.price < 0){
            throw new Error("Price cannot be negative");
        }
        this.price = builder.price;
        this.category = builder.category;
        this.rating = builder.rating;
    }
}

let p = new Product({
    name : "iphone",
    price : -1000,
    category : "Electronics",
    rating : 4.5
})

console.log(p);

p.name = "Samsung";

console.log(p);