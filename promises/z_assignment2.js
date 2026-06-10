// task 1 : write a callback function to download a file
// task 2 : write something into file
// task 3 : upload the file on a url

// implemented using promises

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

let x = download("www.google.com");







x.then(function fulfillmentHandler(value){
    console.log("Processing the downloaded data : ",value);
    return writeFile("abcdef");
})

.then(function fulfillmentHandler(fileName){
    console.log("file is written with the name : ",fileName);
    return uploadFile("www.upload.com", fileName);
})

.then(function fulfillmentHandler(status){
    console.log("File upload status : ",status);
})