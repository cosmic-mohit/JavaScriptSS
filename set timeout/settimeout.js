let x = setTimeout(function() {console.log("one")}, 1000);
let y = setTimeout(function() {console.log("second one")}, 500);


//  when we execute setinterval in a runtime environment we get
// a interval id is returned

// we can also store that interval id

// let x = setInterval(function () {console.log("hello")}, 1000);
// console.log(x);

//  we can clear settimeout using clear timeout function and by passing timeout id here x and y are timeout id

clearTimeout(y);

// Since the timeout is cleared, the callback function (function() { console.log("second one") }) will not be executed.

