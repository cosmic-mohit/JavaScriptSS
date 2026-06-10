function download(url){
    return new Promise(function execute(resolve, reject){
        console.log("Start downloading data from : ",url);
        setTimeout(function down() {
            console.log("Downloading completed");
            const content = "ABCDEF";
            resolve(content);
        }, 5000);
    })
}

function writeFile(data){
    return new Promise(function executor(resolve, reject){
        console.log("Start writing a file with data :", data);
        setTimeout(function write() {
            console.log("file written succesfully");
            const fileName = "abc.txt";
            resolve(fileName);
        }, 5000);
    })
}

// async await basically solve the prblm of promise in which we need to create a .then chain or other things
// any function that we write using async is a promise based function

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
/*

The async function declaration creates a binding of a new async function to a given name.
The await keyword is permitted within the function body, enabling asynchronous, 
promise-based behavior to be written in a cleaner style and avoiding the need to explicitly configure promise chains.


An async function declaration creates an AsyncFunction object. Each time when an async function is called,
it returns a new Promise which will be resolved with the value returned by the async function, 
or rejected with an exception uncaught within the async function.

An async function always returns a promise
--if simplry return with primitve or non primitve value it got fulfilled
--if got throw it will get rejected

asynce function fun(){
    return {},10; fulfilled with value {} or 10
    throw {}; rejected
}

 */

async function steps(){
    const downloadedData = await download("www.google.com");
    console.log("Downloaded data is : ", downloadedData);

    const writeInFile = await writeFile(downloadedData);
    console.log("File written succesfully with data :", writeInFile);

    const uploadingFile = await uploadFile(writeInFile, "www.insta.com");
    console.log("File upload status is : ", uploadingFile);

    return uploadingFile;
}

steps();

// no need to use these fn further await will handle it automatically
// const iterator = steps();
// const future = iterator.next();
// future.value.then(doAfterReceiving);
// future.value.then(doAfterWriting);