function getMessage() {
    return "Hello from Jenkins CI/CD Pipeline - v3";
}

module.exports = getMessage;

if (require.main === module) {
    const http = require("http");

    const server = http.createServer((req, res) => {
        res.end(getMessage());
    });

    server.listen(3000, () => {
        console.log("Server running on port 3000");
    });
}
