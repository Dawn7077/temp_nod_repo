//os module
// let os = require('os')
// os.freemem
// // console.log(os.userInfo())
// // console.log(os.freemem())
// console.log(os.uptime())
// let currentOS  = {
//     name: os.type(),
//     release : os.release(),
//     totalMem: os.totalmem(),
//     freeMem : os.freemem()
// }
// console.log(currentOS)

//path module
  
// let path  = require('path')
// const filePath = path.join('/content','subfolder','text.txt')
// console.log(filePath)
// let base = path.basename(filePath)
// console.log(base)
// const absolute = path.resolve(__dirname,'content', 'subfolder','text.txt')
// console.log(absolute)


// file module fs- file system module has both sync and async code/nonblockin

// const file = require('fs')
// const { log } = require('console')
// sync>>

// console.log('start')
// const firstRead = file.readFileSync('./content/first.txt','utf8')
// let secondRead = file.readFileSync('./content/second.txt','utf8')
// console.log(firstRead,secondRead)
// file.writeFileSync('./content/second.txt','this is the second text file')
// //create new file if there is no file loctaion node will create it and if present we can append to the existing text using {flag:'a'} and the text will not be overriden
// file.writeFileSync('./content/third.txt',` babababababab  >>>> this is the now created third file using the text from 1st and 2nd : ${firstRead} || ${secondRead}`,{flag:'a'})
// secondRead = file.readFileSync('./content/second.txt','utf8')
// console.log(secondRead)
// console.log('done')

// async>>
// console.log('start')
// const writeFile = file.writeFile
// file.readFile('./content/first.txt','utf8',(err,result)=>{
//         if(err){
//                 console.log(err)
//                 return
//             }
//             const first = result
//             file.readFile('./content/second.txt','utf8',(err,result)=>{
//                     if(err){
//                             console.log(err)
//                             return
//                         }
//                         const second = result
//                         file.writeFile('./content/subfolder/third.txt',`newly created file : : ${first}  ${second}`,(err,result)=>{
//                                 if(err){
//                                         console.log(err)
//                                         return
//                                     }
//                                     console.log('done')
//                                 })
//                             })
//                         })
//                         console.log('on to next task')


//http module 
// const http = require('http')
// const server = http.createServer((request,response)=>{
//     if(request.url ==='/'){
//         response.end('Welocme to our Home Page ')
//     } 
//     else if(request.url ==='/about'){
//         response.end('Here is our history ')
//     }else{
         
//     response.end(`
//         <h1>whooo!</h1>
//         <p>we dont have that page</p>
//         <a href="/">back home </a>
//         `)
//     }
// })
// server.listen(1212) //after going live use crtl c to exit the running in the node 

// f for stream module
// const { writeFileSync } = require('fs') 
// for (let i = 0 ; i<100000 ; i++ ){
//     writeFileSync('./content/big.txt',`hello world ${i}\n`,{ flag:'a'})
// }