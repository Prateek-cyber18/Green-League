const fs = require("fs");

const image = fs.readFileSync("rose.jpg", { encoding: "base64" });
console.log(image);