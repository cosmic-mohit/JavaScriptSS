// in arrow functions the this keyword is not bound to the function
// and it get resolved lexically. 

// exp

const obj = {
    firstName : 'mohit',
    greet : ()=>{
        // as there is no reference of this inside arrow function so it will
        // be resolved lexically outside arrow function this is reffering 
        // to global object where there is nothing like firstName so it
        // will be undefined
        console.log("my name is ", this.firstName);
    }
}

obj.greet();

/*

💥 What's Going Wrong:

greet is defined as an arrow function.

Arrow functions don’t get this from the object they're in.

So, this.firstName actually refers to the firstName in the outer (global) scope.

In the global scope, there's no firstName, so you get undefined.

*/