// fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
// .then(res=>{
//     console.log(res)
//     if(!res.ok){
//         throw new Error("not found hahah")
//     }
//     return res.json()
// })
// .then(data=>console.log(data.id) )
// .catch(e=> console.error(e))

async function fetchData() {
    try{
        const pokemon =document.querySelector("#pokemonname").value.toLowerCase()
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`)
        if(!res.ok){
            throw new Error('couldnt fecth the resourse')
        }
        const data = await res.json();
        const pokemonsprite = data.sprites.front_default;
        const image = document.getElementById('pokemonsprit')
        image.src = pokemonsprite
        image.style.display= 'block'
        image.style.width= "6 rem";
    }
    catch(er){
        console.log(er)
    }
    
}
 