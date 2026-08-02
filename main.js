const path = require("node:path");
//q1
function filedirpath(){
console.log(__filename);
console.log(__dirname);
}
filedirpath();
//q2
function getFilebasename(filePath) {
  return path.basename(filePath);
}
console.log(getFilebasename("C:/BackEnd/assignment/Assignment2/main.js"));
//q3
function buildPath(obj) {
  return path.format(obj)
}
console.log(buildPath({
  dir: "/folder",
   name: "app",
   ext: ".js"
 }));
//q4//
function getFileExtension(filePath) {
  return path.extname(filePath);
}
console.log(getFileExtension("C:/BackEnd/assignment/Assignment2/main.js"));
//q5//
function parsePath(filePath) {
  return {
    Name: path.parse(filePath).name,
    Ext: path.parse(filePath).ext
  };
}
console.log(parsePath("/home/app/main.js"));
//q6
function isAbsolute(filepath){
    return path.isAbsolute(filepath);
}
console.log( path.isAbsolute("/home/user/file.txt"));
//q7
function joinpath(...obj){
    return path.join(...obj)
}
console.log(joinpath("src","components", "App.js"));
//q8
function relativepath(relativePath){
    return path.resolve(relativePath)
}
console.log(relativepath("./index.js"));
//q9

function joinPaths(path1, path2) {
    return path.join(path1, path2);
}
console.log(joinPaths("/folder1", "folder2/file.txt"));

//q10
const fs = require("fs");

function deleteFile(path) {
    fs.unlink(path, () => {
        console.log("The file.txt is deleted.");
    });
}
deleteFile("/path/to/file.txt");
//q11


function createFolder(folderpath) {
    if (!fs.existsSync(folderpath)) {
        fs.mkdirSync(folderpath);
    }
    console.log("Success");
}

createFolder("folder");

//q12

const EventEmitter = require("events");

const event = new EventEmitter();

event.on("start", () => {
    console.log("Welcome event triggered!");
});
event.emit("start");
//q13


event.on("login", (username) => {
    console.log("User logged in: " + username);
});
event.emit("login", "Ahmed");
//q14


function readFile() {
    if (!fs.existsSync("./notes.txt")) {
        fs.writeFileSync("./notes.txt", "This is a sample note file.\n");
    }

    const data = fs.readFileSync("./notes.txt", "utf8");
    console.log(data);
}

readFile();
//q15

fs.writeFile("./asy.txt", "Async save", () => {
    console.log("Success");
});
//q16


console.log(fs.existsSync("./file.txt"));
//q17
const os = require("os");
function getInfo() {
    return {
        Platform: os.platform(),
        Arch: os.arch()
    };
}
console.log(getInfo());
//q18
const stream = fs.createReadStream("./notes.txt", "utf8");

stream.on("data", (chunk) => {
  console.log(chunk);
});
//q19
const readStream = fs.createReadStream("./source.txt");
const writeStream = fs.createWriteStream("./dest.txt");

readStream.pipe(writeStream);

console.log("File copied using streams");
//q20
const zlib = require("zlib");

fs.createReadStream("./data.txt")
  .pipe(zlib.createGzip())
  .pipe(fs.createWriteStream("./data.txt.gz"));

console.log("File compressed");

//==============================================================================//
                            