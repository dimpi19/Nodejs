// console.log(_file);

// const fs = require("fs");
// fs.writeFileSync("hello.txt", "Hello");
// fs.appendFileSync("hello.txt", " Welcome ");
// fs.renameSync("hello.txt", "hyy.txt");

// a = fs.readFileSync("hyy.txt", (err, data) => {
//     if (err) {
//         return console.log(err);
//     }
// })
// console.log(a.toString());

// fs.unlinkSync("hyy.txt")

// fs.writeFile("copy.txt", "hello", (err, data) => {
//     if (err) {
//         return console.log(err);
//     }
// })

// fs.appendFile("copy.txt", " Welcome", (err, data) => {
//     if (err) {
//         return console.log(err);
//     }
// })

// fs.rename("copy.txt", "Come.txt", (err, data) => {
//     if (err) {
//         return console.log(err);
//     }
// })

// fs.readFile("Come.txt", (err, data) => {
//     if (err) {
//         return console.log(err);
//     }
//     console.log(data.toString());
// })
// fs.unlink("Come.txt", (err, data) => {
//     if (err) {
//         return console.log(err);
//     }
// })


function add(a, b) {
    return a + b;

}
const PI = 3.1415;

module.exports={add}

