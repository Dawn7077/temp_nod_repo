const express = require('express')
const router = express.Router()
router.use(logger,logger,logger)
router.get('/',(req,res)=>{
    res.send('Users Page\n'+user)
})
router.get('/new',(req,res)=>{
    res.render('user/new',{ a:'Test'})
})
router.post('/',(req,res)=>{
    user.push(req.body.Name)
    console.log(user)
    res.send(`Created User ${user[user.length-1]}`)
})


router.route('/:id',)
    .get((req,res)=>{ 
        res.send(`hey there user ${req.params.id}`)
    })
    .put((req,res)=>{ 
        res.send(`update there user ${req.params.id}`)
    })
    .delete((req,res)=>{ 
        res.send(`delete the user ${req.params.id}`)
    })
function logger (req,res,next){
    console.log('ON PORT 5000',req.originalUrl)
    next()
}
let user = []

router.param('id',(req,res,next,id)=>{
    // console.log(id)
    next()
})
module.exports = router