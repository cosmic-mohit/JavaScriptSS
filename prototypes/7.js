// const newObj = {
//     firstName : 'mohit',
//     greet : function () {
//          console.log("my name is", this.firstName);
//     }
// }

// const obj = {
//     firstName : 'kanak'
// }

// newObj.greet.call(obj);
// VM68:4 my name is kanak
// undefined
// newObj.greet();
// VM68:4 my name is mohit
// undefined


const obj = {
    firstName : 'mohit',
    greet : function(){
        console.log("my name is", this.firstName);
    }
}

const newObj = {
    firstName : 'kanak'
}

obj.greet.call(newObj);