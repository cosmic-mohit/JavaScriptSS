/*

This keyword in js:
--> it basically refers to the calling site(context)/or the current object of the class except one case
--> that one case : when this is used inside "arrow functions" it does not refers to object of current class
--> when we directly print this in console.log it actually take the calling context as global object
    so saying that it refers to current object is not right

Dot operator:
--> calling any properties in context of any object

*/

let iphone = {
    name : "iphone 15",
    price : "100000",
    discount : "15%",

    display(){
        console.log("first display :",this);
    }
}

let android = {
    name : "samsung",
    model : "S21",
    price : "1200000",
    
    display(){
        console.log("second display :",this);
    }
}


// here android is the calling site
// android.display();


// it is a object and can be a window object depends upon runtime features
// console.log(this);
