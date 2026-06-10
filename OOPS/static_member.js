class Proudct{
    // here x is the static member of the class that can only be acceseed by the class name
    // and not by the object of the class and it is shared by all the objects of the class
    
    static x = 10;

   constructor(name, price){
       this.name = name;
       this.price = price;
   }
}

let p = new Proudct("iphone", 100000);