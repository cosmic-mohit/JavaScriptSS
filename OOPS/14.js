/*

call() apply() bind()

--> These function helps us to bind the context of this keyword to the particular object

Bind --> It basically creates a new method which has its own this object

*/

var player1 = {
    first_name : "Hardik",
    last_name : "Pandya",
    position : 6,
    can_bowl : true,

    getDetails : function (){
        console.log(this.first_name, this.last_name,"comes to bat at position",this.position);
    }
}

const obj = function(){
    console.log(this.getDetails());
}

// as i am calling obj directly and it doesn't have this object so function
// getDetails will not be acceseed directly
// obj() ---> this will give error as it doesn't have scope of this

// let x = obj.bind(player1);

// x();


// so i can bind my obj with object player 1 to overcome such challange


// call() -----

const obj1 = function(x,y){
    console.log(x+y);
    console.log(this.getDetails());
}

obj1.call(player1, 54, 32);
// i can also do ----> obj1.call(player1) no args means the value will be undefined


// diff bw bind and call ---> bind returns a whole new object whereas call immediately calls 
                            // the associated object with it
                            


// apply()

// ----> apply is same as call just the args that are passed are in the form of array [54,32]
