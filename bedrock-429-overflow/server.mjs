import { createServer } from 'node:http';

createServer((_, res) => {
  res.writeHead(200, { 'content-type': 'text/html' });
  res.end('<!doctype html><title>Home</title><h1>Home</h1><button>Save</button>');
}).listen(Number(process.env.PORT));
