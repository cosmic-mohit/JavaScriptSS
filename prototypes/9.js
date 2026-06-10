/*

Apply()

this works same as call, the only difference is instead of taking n number
of parameters it takes only two :

-- first is the new object to which this will refer to
-- second is an array of values which will be passed to the function

*/

// insteading of passing parameters by seperating them with comma 
// use array of values

const obj = {
    car : 'fortuner',
    bhaukal : function(a, b){
        console.log("bhaukal to bas", this.car,"ka hi h",a,b)
    }
}

const newObj = {
    car : 'Bolero'
}

obj.bhaukal.apply(newObj, ["samjhe", "bhosdiwale"]);