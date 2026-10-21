import fs from "fs";
fs.writeFile("sample.txt", "This is asample text file using asynchronous file operations using nodejs", (err) => {
  if (err) {
    console.error("Error while writing file:", err);
    return;
  }
  console.log("File created and data written");
  fs.appendFile("sample.txt", "\nAppended line using Node.js", (err) => {
    if (err) {
      console.error("Error while appending file:", err);
      return;
    }
    console.log(" Data appended to file");
    fs.readFile("sample.txt", "utf-8", (err, data) => {
      if (err) {
        console.error("Error while reading file!", err);
        return;
      }
      console.log("File data:", data);
    });
  });
});