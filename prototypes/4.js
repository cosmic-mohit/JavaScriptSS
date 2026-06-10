// so where can prototypes be used?

// // 1. Inheritance
// // 2. Object.create()

// now talking about inheritance take and exp of bookMyshow application
// where you can book tickets for movie, concert, and comedy events right

// so to book ticket for all three events will you right booking logic for 3 
// times no right as booking procedure will be same in all three scenarios

// in that case we can use prototypal inheritance

// in which we create a superior class event inside which will be a member
// function bookTicket

// and we will create three child class as movie, comedy and concert

// and we will inherit the parent class event in all three child classes

// and now the .prototype.__proto__ of all these three child classes will
// point to .prototype of parent class event where bookTicket function is available

class Event{
    bookevent(){
        console.log("booking event");
    }
}

class movie extends Event{
    showtime(){
        console.log("time");
    }
}

console.log(movie.prototype);