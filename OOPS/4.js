/*

New keyword in js :
--> use to create brand new instance/object of a particular class
--> whenever we create a new object of class the constructor fun is called
                                                    |__>> constructor is use to initialize a object

--> if we didn't defined any of our own constructor than the default one will be called when creating a new object
--> and if we define our own manual constructor it will work as defined
    === in languages like cpp and java constructor has the same name as class name but this is not the case with js
    === the name of even a manual or self defined constructor is "constructor" only
    === and also we can have only single constructor inside a class

*/

class Product{

    // if i have defined my own constructor with some parameter than no need to write these data members, it will run fine
    // wihtout it, like i have done in line no : 23
    name;
    price;
    Offer;

    constructor(){
        this.name = "love";
        this.price = "priceless";
        this.Offer = "100% off on ur life";
        // as constructor is a fun so i'll try to return something which is primitve means not object then
        // it will run fine, but i'll return a totally diff or new object it will return than instead of obj with gn parameter
        // return "10";
        // return {x : 10};  
        // return 10;
        // return {};

        // and if we didn't return anything that will be equal to : return this;

        return this;
    }

    // constructor(name, price, offer){
    //     this.name = name;
    //     this.price = price;
    //     this.Offer = offer;
    // }

    display(){
        // 
    }
}


// this will awake the default constructor to create this new object
const p = new Product();
console.log(p);