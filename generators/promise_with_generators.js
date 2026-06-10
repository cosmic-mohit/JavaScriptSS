// task 1 : write a callback function to download a file
// task 2 : write something into file
// task 3 : upload the file on a url

// implemented using promises

// impppppppppppppppppp : generators are not async functions by themselves but they acts 
                //        async when integrated with the  promises



// and if u dnt want to use generators simply use async await ( async before fn name and replace yield with await)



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

function doAfterReceiving(value){
    iterator.next(value);
}

function doAfterWriting(value){
    iterator.next(value);
}

function* steps(){
    const downloadedData = yield download("www.google.com");
    console.log("Downloaded data is : ", downloadedData);

    const writeInFile = yield writeFile(downloadedData);
    console.log("File written succesfully with data :", writeInFile);

    const uploadingFile = yield uploadFile(writeInFile, "www.insta.com");
    console.log("File upload status is : ", uploadingFile);

    return uploadingFile;
}

const iterator = steps();
const future = iterator.next();
future.value.then(doAfterReceiving);
future.value.then(doAfterWriting);
// console.log(iterator.next());