function Events(date){
    this.movieDate = Date;
}

function movie(name,date){
    // in case of function we can not use super to invoke other function constructor 
    // super(date);

    // instead of it we can do something like
    Events.call(this, date);
    this.movieName = name;
}

let k = new movie("her","10-06-2005");
console.log(k);