class heap{
    constructor(){
        this.arr=[]
    }
    disp(){
        console.log(this.arr)
    }
    insert(v){//min heap
        this.arr.push(v)
        //moveup -> arr end to 0 check
        let i=this.arr.length-1
        while(i>0){
            let p = Math.floor((i-1)/2)
            if(this.arr[p]>this.arr[i]){
                [this.arr[p],this.arr[i]] = [this.arr[i],this.arr[p]]
                i=p
            }else{
                break
            }
        }
    }
    remove(){
        if(this.arr.length===0)return null
        if(this.arr.length===1)return this.arr.pop()
        let t = this.arr[0]
        this.arr[0] = this.arr.pop()
        //move down-. check w/ child if min or not
        let i=0
        while(true){
            let l = 2*i+1,r= 2*i+2
            let m = i
            
            if(l<this.arr.length && this.arr[l]<this.arr[m])m=l
            if(r<this.arr.length && this.arr[r]<this.arr[m])m=r
            
            if(i!==m){
                [this.arr[i],this.arr[m]] = [this.arr[m],this.arr[i]]
                i=m
            }else{
                break
            }
        }
        return t
    }
    
    heapsort(){
        let a  = []
        while(this.arr.length){
            a.push(this.remove())
        }
        return a
    }
}


let h = new heap()
h.insert(10)
h.insert(9)
h.insert(3)
h.insert(7)
h.insert(2)
h.insert(4)
h.insert(5)
h.disp()
console.log(h.heapsort())




// ////////////////////////////////////////////////////////////////
let arr=[
    {
        name:'dawn',
        age:23,
    },
    {
        name:'hjskadf',
        age:27,
    },
    {
        name:'fd',
        age:33,
    },
    {
        name:'daswn',
        age:73,
    },
    {
        name:'tw',
        age:25,
    },
    {
        name:'sdaf',
        age:29,
    },
    {
        name:'hf',
        age:12,
    },
    ]
class heap{
    constructor(){
        this.arr=[]
    }
    // [4,3,6,4,1]
    insert(v){//minheap[] 
        this.arr.push(v)   
        let i =this.arr.length-1
        while(i>0){
            let p = Math.floor((i-1)/2)
            
            if(this.arr[i].age < this.arr[p].age){
                [this.arr[i],this.arr[p]] = [this.arr[p],this.arr[i]]
                i=p
            }else break
            
        }
    }
    
    remove(){
        let t =this.arr[0]
        this.arr[0] = this.arr.pop()
        let i=0
        while(i<this.arr.length){
            let l = 2*i+1,r = 2*i+2, m=i ,len = this.arr.length 
            
            if(l<len && this.arr[l].age < this.arr[m].age)m=l
            if(r<len && this.arr[r].age < this.arr[m].age)m=r
            
            if(i!==m){
                [this.arr[i],this.arr[m]] = [this.arr[m],this.arr[i]]
                i=m
            }else{
                break
            }
            
        }
        console.log(t)
    }
    
    disp(){
        console.log(this.arr)
    }
}


let h1 = new heap()
while(arr.length){
    h.insert(arr.shift())
}
h1.disp()
h1.remove()
h1.disp()


    //  29
  // 25    23 
// 73 27  33    
    



// =================================================================
class graph{
    constructor(){
        this.list={}
    }
    addvertex(v){
        if(!this.list[v]){
            this.list[v]=[] 
            return true
        }
    }
    //a;[b,c]
    addedgs(v1,v2){
        if( this.list[v1]  && this.list[v2]) {
            if(!this.list[v1].includes(v2)){
                this.list[v1].push(v2)
            }
            if(!this.list[v2].includes(v1)){
                this.list[v2].push(v1)
            }
            
            
            
        }
        return false
        
    }
    
    removeEdgs(v1,v2){
        if( this.list[v1]  && this.list[v2]) {
            this.list[v1] = this.list[v1].filter(v!==v2)
            this.list[v2] = this.list[v2].filter(v!==v1)
            return true
        }
        return false
    }
    // a-b-c-a
    
    checkCycle(n){
        if(!this.list[n])return false
        let s =[]
        let vis =new Set()
        s.push(n)
        while(s.length){
            let t =s.pop()
            
        }
    }
    
    disp(){
        console.log(this.list)
    }
    
} 

const g2= new graph()
g.addvertex('A')
g.addvertex('B')
g.addvertex('C')
g.addedgs('A','C')
g.addedgs('B','C')
g.addedgs('B','A')
g.disp()


// ========================================
class graph{
    
    addedgNonweighted(v1,v2){
        if( this.list[v1] && this.list[v1]){
            if(!this.list[v1].includes(v2))this.list[v1].push(v2)
            if(!this.list[v2].includes(v1))this.list[v2].push(v1)
            return true
        }
        return false
        
    }
    removeEdgNonWeigh(v1,v2){
        if(this.list[v1] && this.list[v2]){
            this.list[v1] = this.list[v1].filter(v=>v!==v2)
            this.list[v2] = this.list[v2].filter(v=>v!==v1)
            
            return true
        }
        return false
    }
    removeVx1(v){
        if(this.list[v]){
            for(let e of this.list[v]){
                this.removeEdg(v,e)
            }
            delete this.list[v]
            return true
        }
    } 
    removeVxNonweight(v){
        if(this.list[v]){
            for(let e of this.list[v]){
                this.list[e] = this.list[e].filter(x=>x!==v)
            }
            delete this.list[v]
            return true
        }
        return false
    }
    
    constructor(){
        this.list={}
    }
    advx(v){
        if(!this.list[v]){
            this.list[v]=[]
        }
        return true
    }
    
    
    addedg(v1,v2,w){
        if( this.list[v1] && this.list[v2]){
            this.list[v1].push({node:v2,w:w})
            this.list[v2].push({node:v1,w:w})
            return true
        }
        return false
        
    }
    removeEdg(v1,v2){
        if(this.list[v1] && this.list[v2]){
            this.list[v1] = this.list[v1].filter(v=>v.node!==v2)
            this.list[v2] = this.list[v2].filter(v=>v.node!==v1)
            
            return true
        }
        return false
    }
    removeVx(v){
        if(this.list[v]){
            for(let e of this.list[v]){
                this.list[e.node] = this.list[e.node].filter(x=>x.node!==v)
            }
            delete this.list[v]
            return true
        }
        return false
    }
    
    
    bfs(s){
        if(!this.list[s])return false
        let q=[],res=[],i=0
        let vis= new Set()
        q.push(s)
        while(i<q.length){
            let t =q[i]
            res.push(t)
            vis.add(t)
            
            for(let e of this.list[t]){
                if(!vis.has(e.node) && !q.includes(e.node)){
                    q.push(e.node)
                }
            }
            i++
        }
        
        return res
    }
    dfs(s){
        if(!this.list[s])return null
        let stack=[],res=[]
        let vis= new Set()
        stack.push(s)
        
        while(stack.length){
            let t = stack[stack.length-1]
            if(!vis.has(t)){
                vis.add(t)
                res.push(t)
            }
            
            let vxflag = false
            for(let i of this.list[t]){
                let neighbour = i.node ?? i
                if(!vis.has(neighbour)){
                    stack.push(neighbour)
                    vxflag =true
                    break
                }
            }
            
            if(!vxflag){
                stack.pop()
            }
        }
        return res
    }
    dfsR(node,vis=new Set(),res=[]){
        if(!this.list[node]) return res
        if(vis.has(node))return  
        vis.add(node)
        res.push(node)
        
        for(let i of this.list[node]){
            if(!vis.has(i.node)){
                this.dfsR(i.node,vis,res)
            }
        }
        
        return res
        
    }
    
    dijkstra(s){ 
    let dis ={}
    let vis =new Set()
    let stack=[]
    
    for(let node in this.list){
        dis[node]=infinity
    }
      
    // 3. while not all visited:
    //    a. pick unvisited node with min dist  ← simple loop for now
    //    b. mark visited
    //    c. for each neighbor:
    //       if dist[current] + edge.w < dist[neighbor]
    //           update dist[neighbor]
    
    // 4. return dist
    }
}

const g = new graph()
g.advx('A')
g.advx('B')
g.advx('C')
g.advx('D')
g.addedg('A','B',2)
g.addedg('C','A',4)
g.addedg('D','B',2)
g.addedg('C','D',1)
console.log(...Object.values(g))   
console.log(g.dfs('A'))   