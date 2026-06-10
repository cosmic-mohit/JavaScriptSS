class Product{
    constructor(builder){
        this.name = builder.name;
        this.price = builder.price;
        this.category = builder.category;
    }

    displayProduct(){
        console.log(`Name : ${this.name}`);
        console.log(`Price : ${this.price}`);
        console.log(`Category : ${this.category}`);
    }

    // as static members are shared by all the objects of the class
    // so we can use them to create the builder pattern

    // and also static members are enclosed with the class so we can use 
    // them to create the builder pattern


    // as get builder is a static member so it is associated with the product class

    // by creating this builder class we can awake this whenever we do
    // somethging like Product.Builder, and static keyword is used to 
    // associate with the class and not with the object, if we only write 
    // get builder then it will be associated with the object of the class
    // it will act as a normal getter, so to create a object by using get 
    // builder we need another object which is a waste of memory 
    // now this static get builder will act as a method of the class
    static get Builder(){

        class Builder{
            constructor(){
                // defining default value is not a necessary step to do so we can ignore this 
                this.name = "";
                this.price = 0;
                this.category = "";
            }

            setName(name){
                this.name = name;
                // code will run fine without using return this but it is a good 
                // practice to use it

                // if we'll not use return this then we can do something like for a object
                // let obj = new Product.Builder();
                // obj.setName("iphone");
                // obj.setPrice(1000);
                // obj.setCategory("Electronics");
                return this;
            }

            setPrice(price){
                this.price = price;
                return this;
            }

            setCategory(category){
                this.category = category;
                return this;
            }


            // this method will return the object of the product class
            // as we'rent using return statement in the constructor of the builder class
            // so we can't use the new keyword to create the object of the builder class
            // so we can use the build method to create the object of the product class
            build() {
                // here this refers to the object of the builder class
                // and we are returning it is a object or product class
                return new Product(this); 
            }

        }

        return Builder;
        // we can also use something like new Builder() but it is not a good practice
        // but in this case while calling the builder class in main function we should not use new keyword
   }
}

// now to create object of builder class we will call it throgugh the class name and not through the object

/*

Product.builder calls the get builder method of the Product class and returns
the builder class object.

*/

const p = Product.Builder; // output : [class : builder]
console.log(p);


// as we are using return statement in builder class so we can chain the methods
// and we can also use the methods of the builder class in the same line

const k = new Product.Builder()
                        .setName("inProcess")
                        .setCategory("task")
                        .setPrice(100000)
                        .build();

 

console.log(k);

const m = Product.Builder.setName("mohit").setCategory("aashiq").setPrice("priceless").build();

console.log(m);
// displayProduct(m);

const product = new Product.Builder()
                    .setName("iphone")
                    .setPrice(1000)
                    .setCategory("Electronics")
                    .build(); // this build method will return the object of the product class

                
console.log(product);
