/*

Data abstraction is a programming technique that relies on the separation of interface and implementation. 
In JavaScript, it can be achieved using classes and objects, where the internal details of an object are hidden 
and only the necessary functionalities are exposed to the outside world.

--> Abstraction can be acheived using acces modifiers:
    generally # before the property name
*/


// function constructor without new keyword
class Product{
    // we can make a property private by using #before it
    #name;
    constructor(name, price, discount){
        this.#name = name;
        this.price = price;
        this.discount = discount;
    }

    // getter and setter helps us to define a method with logic to update values
    // like if i want to update price i can write a method set price and inside setprice
    // i can define logic that if price > 0 update price else print invalid price

    
    // keeping properties private is okk but what if we need to provide atleast
    // some functionality to the end user, in that case we can use getters and setters



    // js provide us with a funtionality of having inbuilt get and set functions
    
    set setName(n){
        if(typeof n != 'string'){
            console.log("Invalid name passed");
            return;
        }
        this.#name = n;
    }
    
    display() {
        console.log(this.#name, this.price, this.discount);
    }
}

const p = new Product("H2R", 1000000, "None");
// currently i am using setName as a function with some argument but if i use set before setName i need not to use it
// as a function anymore, i can directly assign it with some values
p.setName = "Bullet";
// p.setName(-1);
// p.setName("Hayabussa"); // this name will be treaten as a all new property as the name of obj p is private 
console.log(p);
p.display();

