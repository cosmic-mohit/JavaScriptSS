// task 1 : write a callback function to download a file
// task 2 : write something into file
// task 3 : upload the file on a url


// the following task is implemented using callback functions

function download(url, cb){
    console.log("Downloading started");
    setTimeout(function ex(){
        console.log("Downloading complete in 5sec");
        const content = "ABC";
        cb(content);
    }, 5000);
}


function writeFile(data, cb){
    console.log("start writing a file with data : ",data);
    setTimeout(function ex(){
        console.log("file written in 5 sec");
        const file_name = "abc.txt";
        cb(file_name);
    }, 5000);
}

function uploadFile(url, file, cb){
    console.log("Started uploading", file ,"on",url);
    setTimeout(function up(){
        console.log("File uploaded in 5 sec");
        const response = "SUCCESS";
        cb(response);
    }, 5000);
}

// when we are calling function in a squence it doest not show the right flow of the execution 
// as i can only write a file if it is downloaded and then i'll be able to upload it, so i need to call
// writefile and upload file function inside the download callback funtion to make the flow correct

// uploadFile("www.instagram.com", "reel.mp4", function callback(value){
//     console.log("Uploading status : ", value);
// })

// writeFile("abcdef", function callback(value){
//     console.log("The name of the file that is written : ",value);
// })

// download("www.xyz.com", function callback(value){
//     console.log("file name : ",value);
// })


download("www.abc.com", function callback(value){
    console.log("Processing the downloaded data : ",value);
    writeFile("abcdef", function callback(value){
        console.log("Fils is written with name: ",value);
        uploadFile("www.fb.com", "abc.txt", function callback(value){
            console.log("File upload status: ",value);
        })
    })
})


