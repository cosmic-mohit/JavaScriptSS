// .then is also a promise, it also returns a new promise object
// it immediately return a new promise object
// we can also use this new promise object to chain bunch of dot then objects

// while using multiple .then the returned value from the first .then
// will be the fulfilled value of second .then

function download(url){
    console.log("Downloading content from : ",url);
    return new Promise(function execute(resolve, reject){
        setTimeout(function d() {
            console.log("Download completed in 5 seconds");
            const data = "ABCDEF";
            resolve(data);
        }, 5000);
    })
}

x = download("www.xxx.com");

y = x
.then(function fulfilled(value){
    console.log("Content downloaded : ", value);
    // this return statement will the value for next chained .then
    return "New Promise String";
    // and if i will not return anything the value for next .then will be undefined
})

y.then(function fulfilled(value){
    console.log("Value of chained .then : ",value);
})


