const express = require('express')
const app = express()
const session = require('express-session')
app.use(logger)
app.use(session({
    secret:'JesusOverEverything',
    saveUninitialized: false,
    resave: false,
    cookie:{
        maxAge: 600000*60,
    }
}))


app.get('/',(req,res)=>{
    console.log(req.session)
    console.log(req.session.id)
    res.session.visited = true
    res.send('Home Page')
})
app.get('/user',(req,res)=>{
    // console.log('Users Page')
    console.log(req.session.id)
    req.sessionStore.get(req.session.id,(err,data)=>{
        if(err){
            console.log(err)
            throw err
        }
        console.log(data)
    })
    res.send('Users Page')
})

function logger (req, res , next){
    console.log(req.originalUrl)
    next()
}
function auth(req,res,next){
    if(req.query.auth ==='true'){
        next()
    }else{
        res.redirect('/')
    }
}

app.listen(7000)