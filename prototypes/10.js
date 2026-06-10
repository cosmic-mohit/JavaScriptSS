// interesting case 

var name = 'abcd';

let obj = {
    name : 'xyz',
    sayMyName : function(){
        console.log("my name is", this.name);
    }
}

// obj.sayMyName.call()
obj.sayMyName.call();

// as we are not passing any argument in the call function than 
// this will refer to global scope