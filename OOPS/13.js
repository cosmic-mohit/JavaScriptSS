// Behaviour of this keyword for arrow functions

// in case of arrow function this keyword is resolved lexically

var obj = {
    name : "mohit",
    company : "infosys",

    display : ()=> {
        // this doesn't define in this scope
        // and yet this is a arrow function so it will act as a another variable
        console.log(this.name,"works in ",this.company);
    }
}

var obj1 = {
    name : "kanak",
    company : "google",
    
    // console.log(this); will not work here as there is no definition of this here
    display : () =>{
        // here also we do not have definition of this, neither in display nor in setTimeout function
        setTimeout(() => {
            console.log(this.name,"works in",this.company);
        }, 3000);
    }
}

var obj2 = {
    name : "anshul",
    company : "microsoft",

    // here we have definition of this function as we are using function, and
    // every function js have a global object this
    display : function (){
        console.log(this);
        setTimeout(() => {
            console.log(this.name,"works in",this.company);
        }, 3000);
    }
}

// we have a global this object, we can also print that
console.log(this);

obj.display(); // output : undefined works in undefined
obj1.display(); // output : undefined works in undefine
obj2.display(); // output : anshul works in microsoft