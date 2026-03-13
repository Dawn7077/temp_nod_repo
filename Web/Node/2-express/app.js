/*const http = require('http')
const { readFileSync } = require('fs')

//get all file
const data = [{name:'Jesus Christ',age:'infinity also 33'},
    {name: 'Dawn',age:'24'}
]

const server = http.createServer((req,res)=>{
    if(req.url ==='/'){
        console.log(req.method)
    res.writeHead(200,{'content-type':'application/json'})
    res.write(JSON.stringify(data))
    res.end()
    }else if(req.url ==='/contact'){
        console.log(req.method)
        res.writeHead(200,{'content-type':'text/html'})
    res.write('<h1>Contact Page</h1>')
    res.end()
    }else if(req.url ==='/favicon.ico'){
        console.log(req.method)
    res.writeHead(204)
    res.write('<h1>Contact Page</h1>')
    res.end()
    }
    else{
        console.log(req.method)
        // res.statusMessage = 'wopsie'
    res.writeHead(404,{'content-type':'text/html'})
    res.write('<h1>Error</h1>')
    res.end()
    }
})
server.listen(5000)*/

// const fs = require('fs')
// const url = require('url')
// function handler (req,res){
    //     if(req.url === '/favicon.ico')return res.end()
    //     const log = `${Date.now()}:${req.method} ${req.url} Requested received\n`
    //     const myUrl = url.parse(req.url, true)
    
    //     fs.appendFile('log.txt',log, (err,data)=>{
        //         switch (myUrl.pathname){
            //             case '/':
            //                 if(req.method === 'GET') res.end("Home Page")
            //             break
            //             case '/about':
            //                 const name = myUrl.query.name || ""
            //             res.end(`HI ${name}`)    
            //             break
            //             case '/signup':
            //                 if(req.method === 'GET') res.end("this is the form")
            //                 else if(req.method === 'POST') res.end("Success")
            //             break
            //         default:
            //             res.end("404 not found")
            //         }
            //     })
            // }

// const http = require('http')
// const server = http.createServer(app)

// server.listen(5000)
            
const express = require('express')
const app = express()

app.use(express.static('public'))
app.use(express.urlencoded({extended:true}))

app.set('view engine','ejs')


app.get('/',(req,res)=>{ 
    res.render('index',{name:'dawn'})
})
app.get('/about',(req,res)=>{
    res.send("Hey "+(req.query.a||'')+", this is about page ")
})

const userRouter = require('./routes/user')

app.use('/users',userRouter)




app.listen(5000,()=>console.log("listenning to port 5000"))
 
 