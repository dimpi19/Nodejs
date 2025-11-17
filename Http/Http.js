const http = require("http");

// http.createServer((request, response) => {
//     response.write(request.url)
//     response.end()
// }).listen(3001)

const http = require("http");
http.createServer((req, res) => {
    const path = req.url;
    const method = req.method;
    console.log(path, method);

    if (path.includes("/abc") && method == 'GET') {
        res.write("Home Page")
        res.end()
    }
    else {
        res.write("Contact Page");
        res.end()
    }
}).listen(3000)