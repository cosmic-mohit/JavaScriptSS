// function constructor without new keyword

function Product(n, p, d){
        this.n = "hello";
        this.p = 0;
        this.d = "nothing";
        // by this return statement it will return the whole global this object
        // bcz i haven't used new keyword to create the object p, so for that
        // reason Product is no more a function constructor
        return this;
}

const p = Product();
console.log(p);