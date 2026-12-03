import { createServer } from 'node:http';

// A dense page: 600 rows of text.
const rows = Array.from({ length: 600 }, (_, i) => `<p>row ${i} ${'x'.repeat(40)}</p>`).join('');
createServer((_, res) => {
  res.writeHead(200, { 'content-type': 'text/html' });
  res.end(`<!doctype html><title>Rows</title>${rows}`);
}).listen(Number(process.env.PORT));
