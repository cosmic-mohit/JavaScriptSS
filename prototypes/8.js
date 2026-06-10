// understanding use of call 

const obj = {
    firstName : 'mohit',
    greet : function(welcomeMessage, prompt){
        console.log("My name is", this.firstName, welcomeMessage,prompt);
    }
}

const newObj = {
    firstName : 'kanak'
}

// now if i bind newObj with greet than greet function expects a parametere
// that i haven't give so i need to give it right after passing the newObj
// within the call function itself

obj.greet.call(newObj); // output : My name is kanak undefined

obj.greet.call(newObj, "and i am too cute","really i am"); // output : My name is kanak and i am too cute


// if we didn't pass any new object to call or to apply then this will
// refer to global object