const http = require('http');
const fs = require('fs');
const os = require('os');

const PORT = 5000;

http.createServer((req, res) => {

    
    if (req.url === '/updateUser' && req.method === 'GET') {
        const time = new Date().toISOString() + '\n';
        fs.appendFileSync('visitor.log', time);
        res.end('User added');
    }

   
    else if (req.url === '/Savelog' && req.method === 'GET') {
        const data = fs.readFileSync('visitor.log', 'utf8');
        res.end(data);
    }

    
    else if (req.url === '/backup' && req.method === 'POST') {
        const data = fs.readFileSync('visitor.log');
        fs.writeFileSync('backup.log', data);
        res.end('Backup done');
    }

    
    else if (req.url === '/clearlog' && req.method === 'GET') {
        fs.writeFileSync('visitor.log', '');
        res.end('Log cleared');
    }


    else if (req.url === '/serverinfo' && req.method === 'GET') {
        const info = {
            platform: os.platform(),
            cpu: os.cpus().length,
            freeMem: os.freemem()
        };
    }

   
    else {
        res.end('Invalid route');
    }

}).listen(5000, () => {
    console.log("Server running");
});
