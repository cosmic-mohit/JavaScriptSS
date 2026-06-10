/* Prototype and inheritance */

/* 

same thing i can do with the help of function using property :
--> object.setPrototypeOf(category.prototype, product.prototype);

*/


class category{
    constructor(c){
        this.categoryName = c;
    }
}

class product extends category{
    constructor(c,n){
        super(c);
        this.name = n;
    }
}

let p = new product("mobiles", "android");

console.log(p);

