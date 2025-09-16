const fs = require('fs');

let fileName = 'text.pdf';

let read = fs.readFileSync(fileName, 'utf8');

console.log(read);