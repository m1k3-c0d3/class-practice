const http = require('http');
const books = require('./data/books.json');

const server = http.createServer((req, res) => {
    if(req.url === '/api/books' && req.method === 'GET') {
        
        // res.setHeader('Content-Type', 'application/json');
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(books));
    } else if (req.url.startsWith('/api/books/') && req.method === 'GET') {
        const bookId = req.url.split('/')[3];
        const book = books.find(b => b.id === parseInt(bookId));
        if (book) {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(book));
        } else {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('Book Not Found');
        }
    } else {
         res.writeHead(404, { 'Content-Type': 'text/plain' });
         res.end('Not Found');
    }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});