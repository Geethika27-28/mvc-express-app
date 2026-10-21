import fs from "fs";
const data = "This is a sample text file created using synchronous file operations using Nodejs";
fs.writeFileSync("sample1.txt",data,"utf-8");
console.log("File created successfully");
const readData = fs.readFileSync("sample1.txt","utf-8");
console.log("File data: ",readData);
console.log("File read successfully");
fs.appendFileSync("sample1.txt","\nThis is FSD-II lab.");
console.log("File Appended");
const updateData = fs.readFileSync("sample1.txt","utf-8");
console.log("Updated File Data: ",updateData);
console.log("Program ended")