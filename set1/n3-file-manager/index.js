// Name: Ashley Mae Caburnay
// Section: IV-BSIT A
// Activity: N3 - File Manager
// Date: November 29, 2026

const fs = require("fs");
const path = require("path");

// Create the files folder
const filesDir = path.join(__dirname, "files");
fs.mkdirSync(filesDir, { recursive: true });

// Get command-line arguments
const args = process.argv.slice(2);
const command = args[0];
const filename = args[1];
const content = args.slice(2).join(" ");

// Create file path
const filePath = path.join(filesDir, filename || "");

// CREATE
if (command === "create") {
    if (!filename || !content) {
        console.log("Usage: node index.js create filename.txt content");
    } else if (fs.existsSync(filePath)) {
        console.log("File already exists.");
    } else {
        fs.writeFileSync(filePath, content);
        console.log("File created successfully!");
    }
}

// READ
else if (command === "read") {
    if (!filename) {
        console.log("Please provide a filename.");
    } else if (!fs.existsSync(filePath)) {
        console.log("File does not exist.");
    } else {
        const data = fs.readFileSync(filePath, "utf8");
        console.log("File Content:");
        console.log(data);
    }
}

// UPDATE
else if (command === "update") {
    if (!filename || !content) {
        console.log("Usage: node index.js update filename.txt content");
    } else if (!fs.existsSync(filePath)) {
        console.log("File does not exist.");
    } else {
        fs.appendFileSync(filePath, "\n" + content);
        console.log("File updated successfully!");
    }
}

// DELETE
else if (command === "delete") {
    if (!filename) {
        console.log("Please provide a filename.");
    } else if (!fs.existsSync(filePath)) {
        console.log("File does not exist.");
    } else {
        fs.unlinkSync(filePath);
        console.log("File deleted successfully!");
    }
}

// LIST
else if (command === "list") {
    const fileList = fs.readdirSync(filesDir);

    if (fileList.length === 0) {
        console.log("No files found.");
    } else {
        console.log("Files in folder:");

        fileList.forEach((file) => {
            const fullPath = path.join(filesDir, file);
            const fileName = path.basename(file);
            const extension = path.extname(file);
            const fileContent = fs.readFileSync(fullPath, "utf8");

            console.log("-------------------------");
            console.log("Full Path:", fullPath);
            console.log("Filename:", fileName);
            console.log("Extension:", extension);
            console.log("Content:", fileContent);
        });
    }
}

// INVALID COMMAND
else {
    console.log("Invalid command.");
    console.log("Available commands: create, read, update, delete, list");
}