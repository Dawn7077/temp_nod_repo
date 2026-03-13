class graph{
    constructor(){
        this.list={}
    }
    // list ={a:[{node:b,weight:w},{node:c,weight:w}] }
    
    addV(v){
        if(!this.list[v]){
            this.list[v]=[]
        }
        return true
    }
    
    addEV(v1,v2,w){
        if( this.list[v1] &&  this.list[v2]){
            // if(!this.list[v1].includes(v2))this.list[v1].push(v2)
            // if(!this.list[v2].includes(v1))this.list[v2].push(v1)
             this.list[v1].push({node:v2,w})
             this.list[v2].push({node:v1,w})
            
             return true
        }
         return false
    }
    
    removeEV(v1,v2){
        if(this.list[v1] && this.list[v2]){
            this.list[v1] = this.list[v1].filter(x=>x.node!==v2)
            this.list[v2] = this.list[v2].filter(x=>x.node!==v1)
            
            return true
        }
        return false
    }
    
    removeV(v){
        if(this.list[v]){
            for(let e of this.list[v]){
                this.list[e.node]= this.list[e.node].filter(x=>x.node!==v)
            }
            delete this.list[v]
            return true
        }
        return false
    }
    
    disp(){
        console.log(this.list)
    }
    
    // bfs que level by level traversal ->queue,visit node, push unvisited neighbors
    bfs(s){
        let temp =this.list[s]
        if(!temp)return false
        let q=[],res=[]
        let vis = new Set()
        q.push(s)
        while(q.length){
            let v = q.shift()
            temp = this.list[v]
            if(!vis.has(v)){
                vis.add(v)
                res.push(v)
            }
            for(let e of this.list[v]){
                if(!vis.has(e.node) && !q.includes(e.node)){
                    q.push(e.node)
                }
            }
        }
        
        console.log(res)
    }
    
    // dfs stack/recursion approach -> peek stack,visit,go deeper,if no neighbor → pop
    dfs(s){
        let temp = this.list[s]
        if(!temp)return false
        let stack = [],res=[]
        let vis=new Set()
        stack.push(s)
        while(stack.length){
            let v = stack[stack.length-1] //last element
            if(!vis.has(v)){
                vis.add(v)
                res.push(v)
            }
            let flag =false
            for(let e of this.list[v]){
                if(!vis.has(e.node)){
                    stack.push(e.node) // one node at a time
                    flag =true
                    break
                }
            }
            
            if(!flag){
                stack.pop()
            }
        }
        
        console.log(res)
    }
    
    recDfs(v,vis =new Set(),res=[]){
        if(!v)return null
        if(!this.list[v])return res
        
        if(!vis.has(v)){
            res.push(v)
            vis.add(v)
        }
        for(let e of this.list[v]){
            if(!vis.has(e.node)){
                this.recDfs(e.node,vis,res)
            }
        }
        
        return res
    }
    
    shortest(s,e){
        if( this.list[s] && this.list[e]){
            let dis = {}
        let vis = new Set() ,res=[]
        for (let v in this.list){ //  set all dis to infinity
            if(v===s){
                dis[v]=0
            }else{
                dis[v]=Infinity
            }
        }
        
        let temp = this.list[s]
        
        while(true){ 
            let minDis =Infinity
            let minNode = null
            
            for(let v in dis){ // finds the smallest in dis{}
                if(dis[v]< minDis && !vis.has(v)){
                    minNode =v
                    minDis =dis[v]
                }
            } 
            
            vis.add(minNode)
            res.push(minNode)
            
            if(minNode===e)break
            
            for(let e of this.list[minNode]){
                let newDis = dis[minNode] + e.w
                if(newDis< dis[e.node]){
                    dis[e.node] = newDis
                }
            }
              
            
        }
        console.log(dis,'\n',res.join('->'))
        }
        else if(this.list[s]){
            let dis = {}
        let vis = new Set() ,res=[]
        for (let v in this.list){ //  set all dis to infinity
            if(v===s){
                dis[v]=0
            }else{
                dis[v]=Infinity
            }
        }
        
        let temp = this.list[s]
        
        while(true){ 
            let minDis =Infinity
            let minNode = null
            
            for(let v in dis){ // finds the smallest in dis{}
                if(dis[v]< minDis && !vis.has(v)){
                    minNode =v
                    minDis =dis[v]
                }
            } 
            
            if(minNode===null)break
            vis.add(minNode)
            res.push(minNode)
            
            for(let e of this.list[minNode]){
                let newDis = dis[minNode] + e.w
                if(newDis< dis[e.node]){
                    dis[e.node] = newDis
                }
            }
              
            
        }
        console.log(dis,'\n',res.join('->'))
        }
        return false
        
        
    }
    
}
const g = new graph()
g.addV('A')
g.addV('B')
g.addV('C')
g.addV('D')
g.addV('E')
g.addEV('A','B',3)
g.addEV('A','C',5)
g.addEV('C','B',2)
g.addEV('C','D',6)
g.addEV('C','E',1)

g.disp()
// console.log(g.recDfs('A'))
g.shortest('A')
g.shortest('B')

