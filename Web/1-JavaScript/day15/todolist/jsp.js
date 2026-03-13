const todoList =[];
function addList(){
    let inp= document.querySelector('.js-input')
    let n = inp.value; 
    let d= document.querySelector('.js-date').value
    
    if(!n||!d)return;

    todoList.push({n,d})
    inp.value=""
    showresult()
     
    //    let j= document.createElement("p")
    //    j.innerText=name
    //    document.body.appendChild(j)
    //     // document.body.appendChild(document.createElement("br"))
     
}
function showresult(){
    let todohtml=''
    for(let i =0;i<todoList.length;i++){
        let html = `
            <div>${todoList[i].n} </div><div>${todoList[i].d} </div>
             <div><button onclick="
             todoList.splice(${i},1); addList();showresult();
             " class="deletebtn">Delete</button>
            </div>`
        todohtml+=html
    console.log(todoList[i].n, todoList[i].d)
    }
    document.querySelector('.block').innerHTML=todohtml
}