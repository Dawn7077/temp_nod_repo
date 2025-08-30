/*
const url = require('url')
let u = url.parse('https://www.example.com/path?query=value#hash',true)
let  o = {
    protocol:u.protocol,
    hostname :u.hostname,
    pathname : u.pathname,
    query: u.query
}


// console.log(o)
console.log(url.format('https://www.example.com/path?query=value#hash'))
// console.log(url.format(o))*/
/*const http = require('http')
const server = http.createServer((req,res)=>{
    if(req.url === '/'){
        res.end("Home page")
    }
    else if(req.url === '/about'){
        for(let i = 0 ;i<500;i++){
            for(let j=0;j<1000;j++){
                console.log(i,j)
            }
        }
        res.end("hi")
    }else{
        res.end("error")
    }


})

server.listen(7077, ()=>{
    console.log('server is listening on port 7077...')
})*/

const { Console } = require('console')
// const { readFile } = require('fs')

// const getText = (path)=>{
    //     return new Promise((resolve,reject)=>{
        //         readFile(path,'utf8',(err,data)=>{
            //             if(err){
                //                 reject(err)
                //             }else{
                    //                 resolve(data)
                    //             }
                    //         })
                    //     })
                    // }
                    // why is the normal promise still an issue stated in the tutorial as result we used async and await  
                    // getText('./content/first.txt')
                    // .then((result)=>console.log(result))
                    // .catch((err)=>console.error(err))
                    
const { readFile,writeFile } = require('fs')
const util = require('util')
const readFilePromise = util.promisify(readFile)
const writeFilePromise = util.promisify(writeFile)

const start = async ()=>{
    try{
        const first = await readFilePromise('./content/first.txt','utf8')
        const second = await readFilePromise('./content/second.txt','utf8')
        const third  = await writeFilePromise('./content/asyncfile.txt',`from async non-blocking${first} ${second}`)
        console.log(first,second)
    }catch(err){
        console.log(err)
    }
}
start()