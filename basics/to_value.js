let obj = {};
console.log(obj.valueOf()); // output : {}

let obj2 = {
    valueOf(){
        return 10;
        // return "hello";
    }
};

console.log(obj2.valueOf());

// value returns the same objet if not overwritten

console.log(typeof obj.valueOf());
console.log(10 - obj); // object->number [hint : number] -> toprimitive[input,[hint : number]] -> ordinary->primitve ->
                       // if[hint : string -> tostring ->result{object, object}->string will not call value of]
                       //  else if[hint : number -> valueof ->result{same object}-> object so it will tostring -> result -> string -> Nan]
console.log(10 - obj2);



console.log(+"10");

console.log("18" + obj); // "18" + "[object object]"
console.log(18 + obj); // 18 + "[object object]"






