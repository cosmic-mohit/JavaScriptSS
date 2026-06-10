function process(){
    let i = 1;
    let j = [1,2,3];
    let k = 10;
    function innerProcess(){
        i+=1;
        console.log(j);
    }
    return innerProcess;
}


// js only remember the variables that are used inside lexical scope