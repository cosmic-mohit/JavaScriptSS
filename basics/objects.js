let x = { name : "mohit", age : 19};
let y = {
    name : "kanak",
    age : 18
};

// console.log(x["name"]);
// console.log(y.name);
// console.log(x.age);
// console.log(y["age"]);


// objects are mutable

// x.name = "sengar";
// console.log(x.name);
// y["age"] = 20;
// console.log(y["age"]);
// console.log(x["name"]);

x["company"] = "google";
console.log(x);

delete x.name;
console.log(x);