// going deep in this keyword

let iphone = {
    name : "iphone 15",
    price : "100000",
    discount : "15%",

    display : ()=> {
        // inside arrow fun this keyword does not refer to current object
        console.log(this);
    }
}

let android = {
    name : "samsung",
    model : "S21",
    price : "1200000",
    
    display: function() {
        console.log(this);
    }
}


// now for iphone this will not refer to current object as i have used arrow function
// but for android object it will run with no errors

iphone.display();
android.display();

// output

// {}

// {
//   name: 'samsung',
//   model: 'S21',
//   price: '1200000',
//   display: [Function: display]
// }