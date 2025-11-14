const getRandomFruitsName = require('random-fruits-name')
const { randomTitle, randomDesc, randomMovie } = require('random-movies');

const http = require('http')
const port = 3000;
const hotname = '127.0.0.1'

const myServer = http.createServer((req, res)=>{
  res.write(`<h1>${getRandomFruitsName('en')}</h1>`)
  res.write(`<h1>${randomTitle()}</h1>`)
  res.end();
})

myServer.listen(port, hotname, ()=>{
  console.log(`http://${hotname}:${port}`);
})