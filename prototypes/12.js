// what to do incase of arrow functions


// --- Method 1 (wrap arrow function inside a normal function)
const obj = {
    name : 'mohit',
    greet : function(){
        const arr = ()=>{
            console.log("my name is",this.name);
        }
        arr();
    }
}

obj.greet();