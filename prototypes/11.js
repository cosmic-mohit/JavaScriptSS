/*

Bind()

bind is also same as call, the only difference is, it doesn't directly 
execute the function instead it returns a function that is having
scope of this

*/

const obj = {
    firstName : 'mohit',
    greet : function(a,b){
        console.log("my name is",this.firstName,a,b)
    }
}

const newObj = {
    firstName : 'kanak'
}

const f = obj.greet.bind(newObj);
f("hello", "hii");