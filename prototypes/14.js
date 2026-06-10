class Events{
    constructor(dateOfEvent){
        this.date = dateOfEvent;
    }

    bookEvent() {
        console.log("event booked")
    }
}

class movie extends Events{
    constructor(name, date){
         // there is no use of setting movie date here as it is the property of
        // parent class itself so we must invoke parent class constructor to 
        // define movie date and this is where super keyword helps us

        // this.movieDate = date;

        // use super to invoke parent class constructor
        super(date);

        this.movieName = name;

    }
}

let p = new movie("deadpool", "01-01-2025");
console.log(p);

// now if i want to do the same thing using function then object.create() will help us over there