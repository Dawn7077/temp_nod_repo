//app.js file
const name = require('./new')
const sayHi = require('./utils')
sayHi(name.Jesus)
sayHi(name.Dawn)
console.log(name.a[4])
console.log(name.person.name)
 require('./mindgrenade')

console.log('hi people')
//lodash pakage 
const  _ = require('lodash')
const items = [3, [2, [4, [4]]]]
const newItems = _.flattenDeep(items)
console.log(newItems)