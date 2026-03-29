const os = require('os')
const path = require('path');
const fs = require('fs');
const EventEmitter = require("events");

//Q1
/*
function filePathAndDir() {
  console.log({
    File: __filename,
    Dir: __dirname
  });
}

filePathAndDir()
*/

//Q2
/*
function fileName(path)
{
    const parts = path.split("/")
    console.log(parts[parts.length-1]);   
}

fileName("/user/files/report.pdf")
*/

//Q3

/*
function buildPath(obj) {
  return path.join(obj.dir, obj.name + obj.ext);
}

const obj = {dir: "/folder", name: "app", ext: ".js" }
console.log(buildPath(obj));
*/

//Q4
/*
function getExt(filePath) {
  return path.extname(filePath);
}

console.log(getExt("/docs/readme.md"));
*/

//Q5
/*
function getNameAndExt(filePath) {
  const parsed = path.parse(filePath)
  return {name : parsed.name , ext : parsed.ext};
}

console.log(getNameAndExt("/home/app/main.js"));
*/

//Q6
/*
function isAbsolute (filePath)
{
  return path.isAbsolute(filePath)
}
console.log(isAbsolute("D:/Node js/Assignments/Assignment 2/Karim-mohamed-mon-thu-7-10-Assignment 2-01143612472"));
*/

//Q7
/*
function multipleSegments(...segments)
{
  return path.join(...segments)
}

console.log(multipleSegments("src","components","App.js"));
*/

//Q8
/*
function resolvePath(relativePath)
{
  return path.resolve(relativePath)
}

console.log(resolvePath("./index.js"));
*/

//Q9
/*
function twoPaths(path1,path2)
{
  return path.join(path1,path2)
}

console.log(twoPaths("folder","folder2/file.txt"));
*/

//Q10
/*
async function deleteFile(filePath) {
    await fs.unlink(filePath,()=>
  {
    console.log(`${path.basename(filePath)} is deleted.`);
  })
};

deleteFile("test.txt")
*/

//Q11
/*
function createFolder(dirPath) {
  fs.mkdirSync(dirPath);
  console.log("Success");
}

createFolder("folder")
*/

//Q12
/*
function eventMessage(emit) {
  emit.on("start",() => {
  console.log("Welcome event triggered!");  
  })
  emit.emit("start")
}

const emit = new EventEmitter()
eventMessage(emit)
*/

//Q13
/*
function loginMessage(name) {
  const emit = new EventEmitter()
  emit.on("login",() => {
  console.log(`User logged in : ${name}`);  
  })
  emit.emit("login")
}

loginMessage("Ahmed")
*/

//Q14
/*
function readFileSyncExample(filePath) {
  const content = fs.readFileSync(filePath, "utf-8");
  console.log(`(${path.basename(filePath)}) content => "${content}"`);
}

readFileSyncExample("test.txt")
*/

//Q15
/*
fs.writeFile("./test.txt", "Async save" ,"utf-8",(err)=>{
  if (err) {
    console.error('Error writing file:', err);
    return;
  }
  console.log(`File test.txt has been saved.`);
});
*/

//Q16
/*
console.log(fs.existsSync("./test.txt"));
*/

//Q17
/*
console.log({Platform :os.platform() , Arch:os.arch()});
*/