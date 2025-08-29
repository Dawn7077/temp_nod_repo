//Write a JS program to fetch user data from an API using async-awaitNote: Use fetch with (https://jsonplaceholder.typicode.com/users).
//             E.g.:  
//         If response is OK → Output list of user names  
//         If not OK → Throw error: “Network response was not OK”  
//         If network issue → Catch and log: “Something went wrong: ”
// Output → List of user names in the console

async function fetchdata(){
    try {
        let res = await fetch('https://jsonplaceholder.typicode.com/users')
  
        if(!res.ok){
            throw new Error('Network response was not OK')
        }
        let data = await res.json()
        data.forEach(x=> console.log(x))
       //why is data nothing for me
    }catch(e){
        console.log('something went wrong '+e)
        
    }
}
fetchdata();