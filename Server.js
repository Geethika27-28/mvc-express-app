import http from "http";

const server = http.createServer((req, res) => {
    res.writeHead(200,{"Content-Type":"text/html"});
    res.write("<h1>My Server</h1>");
    res.write("<p> This is response from server</p>");
    res.end();
});

const port = 3000;
server.listen(port,() => {
    console.log(`Server running at http://localhost:${port}/`);
});