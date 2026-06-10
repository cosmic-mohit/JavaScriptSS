let obj = {};
console.log(obj.toString()); // output : [object object] and its type is string not vector or array
console.log(typeof obj.toString());

let obj2 = {
    toString() {
        return "mai hoon don";
    }
};

console.log(obj2.toString()); // output : mai hoon don




