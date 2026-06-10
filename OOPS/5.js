/*

As classes were introduced lately in js, so to fulfill the need of classed and constructor 
we have something as function constructor, it acts similary as a class constructor

*/

function constructor(name, price, discount){
    this.name = "biike";
    this.price = 1000000;
    this.discount = "Not applicable";

    // we can also have member function inside this funcition constructor

    this.display = function () {
        console.log(this);
    }
    // as i am returning nothing from a fun it should give error or undefined but as it is used
    // as function constructor so return nothing will be equal to return "this"
    return this;
}

const p = new constructor();
// console.log(p);
p.display();