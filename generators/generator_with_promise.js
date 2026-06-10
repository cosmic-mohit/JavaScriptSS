function download(url){
    return new Promise(function execute(resolve, reject){
        console.log("Start downloading data from : ",url);
        setTimeout(function down() {
            console.log("Downloading completed");
            const content = "ABCDEF";
            resolve(content);
        }, 3000);
    })
}

function writeFile(data, fileName){
    return new Promise(function executor(resolve, reject){
        console.log("Start writing a file with data :", data);
        setTimeout(function write() {
            console.log("file written succesfully : ",fileName);
            resolve(fileName);
            // resolve(fileName);
        }, 5000);
    })
}

function uploadFile(url, file_name){
    return new Promise(function executor(resolve, reject){
        console.log("Uploading",file_name,"on",url);
        setTimeout(function upload() {
            console.log("file uploaded");
            const status = "SUCCESS";
            resolve(status);
        }, 5000);
    })
}

function* exec(){
    // as i am yielding a promise object here so object's value will be promise 
    // and as more yields are  left so done will be false
    const downloadData = yield download("www.abc.com");
    console.log("Downloaded data is :",downloadData);

    const fileResponse = yield writeFile(downloadData, "abc.txt" )
    console.log("file write status : ", fileResponse);

    const uploadStatus = uploadFile("www.youtube.com", fileResponse);
    console.log("upload status :", uploadStatus);

    return uploadStatus;
}

const it = exec(); // this will give us a generator object having an iterator

// now we can call .next function on that iterator

const ft  = it.next(); 
console.log(ft);
// it.next();


// .then -> it register the callback of what will happen after fullfilling or rejecting the promise

// const it = exec();

// it.next().value
//     .then(res => it.next(res).value)
//     .then(res => it.next(res).value)
//     .then(res => it.next(res));



// Variable	    Type	                Meaning
// it	        Generator Object	    The iterator that controls the generator execution. Has a .next() method.
// ft	        {value, done} Object	The result of calling .next() on it. Contains what was yielded and whether the generator is done.