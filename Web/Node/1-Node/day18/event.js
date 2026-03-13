//event listening on server
/*
const http = require('http')
const server = http.createServer()
server.on('request',(req,res)=>{
    if(req.url === '/'){
        res.end('Welcome')
    }else{
        res.end('error')
    }

})
server.listen(5000)*/

// event listening and Emit()
/*
const EventEmitter = require('events')
const customEmitter = new EventEmitter()
// console.log(customEmitter.events)
customEmitter.on('response',(n)=>{//listens for the event
    console.log(`data 1 received from ${n}`)
})
customEmitter.on('response',(n)=>{//listens for the event
    console.log(`data received 2 from` ,n)
})
customEmitter.on('response2',()=>{//listens for the event
    console.log(`data received 3`)
})
customEmitter.emit('response','dawn')//clicks the event or button from the code it self
customEmitter.emit('response2')
*/


//stream operation from fs module
const { createReadStream } = require('fs') 
const stream = createReadStream('./content/big.txt', {
    highWaterMark:1940000,//by defualt the chuck limit is 64kb with the keyword "highWaterMark:" we can set the limit fo each chunck inatke 
    //encoding:'utf8'//for encoding from utf8 to normal words
})
stream.on('data',(result)=>{
    console.log(result)
})
stream.on('error',(err)=>console.log(err))


