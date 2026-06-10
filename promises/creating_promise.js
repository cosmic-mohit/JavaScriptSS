/* we can create a promise using new keyword

exp : new promise(f)
      Here f is a callback function
      this function f takes two parameters
        1. Resolve
        2. Reject

Here new promise() is a constructor that is creating a new promise
and takes a callback function as parameter 

new promise(f(reject, resolve)){

    // some task that takes a ton of time
       exp : may be a big for loop

}

--> when the resolve function called inside the promise, the promise will 
    go from pending state to resolve state and will eventually be fulfilled.

--> And when the reject function is called, the promise will not be 
    fulfilled and get rejected instantly.
    
--> And if none of the function is called the promise will forever remains
    in the pending state.

*/