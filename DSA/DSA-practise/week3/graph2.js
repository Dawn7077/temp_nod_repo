class graph{
    constructor(){
        this.list={}
    }
    addV(v){
        if(!this.list[v]){
            this.list[v]=[]
        }
        return true
    }
    addEv(v1,v2,w=0){
        if(this.list[v1] && this.list[v2]){
            this.list[v1].push({node:v2,w})
            this.list[v2].push({node:v1,w})
            return true
        }
        return false
    }
    removeEv(v1,v2){
        if(this.list[v1] && this.list[v2]){
            this.list[v1]=this.list[v1].filter(x=>x.node!==v2)
            this.list[v2]=this.list[v2].filter(x=>x.node!==v1)
            return true
        }
        return false
    }
    removeV(v){
        if(this.list[v]){
            for(let e of this.list[v]){
                // this.removeEv(v,e.node)
                this.list[e.node] = this.list[e.node].filter(x=>x.node!==v)
            }
            delete this.list[v]
            return true
        }
        return false
    } 
    disp(){
        console.log(this.list)
    }
    bfs(s){
        let q=[],res=[]
        let vis = new Set()
        if(!this.list[s]){
            return false
        }
        q.push(s)
        let i=0
        while(q.length>i){
            let t =q[i]
            if(!vis.has(t)){
                res.push(t)
                vis.add(t)
            }
                
            for(let e of this.list[t]){
                if(!vis.has(e.node)){
                    q.push(e.node)
                }
            }
            i++
        }
        
        console.log(res)
        
    }
    dfs(s){
        if(!this.list[s])return null
        let stack=[],res=[]
        let vis =new Set()
        stack.push(s)
        while(stack.length){
            let t =stack[stack.length-1]
            if(!vis.has(t)){
                vis.add(t)
                res.push(t)
            }
            let flag = false
            for(let e of this.list[t]){
                if(!vis.has(e.node)){
                    stack.push(e.node)
                    flag=true
                    break
                }
            }
            
            if(!flag){
                stack.pop()
            }
        }
        console.log(res)
    }
    dfsR(node,vis=new Set,res=[]){
        if(vis.has(node))return res
        if(!this.list[node])return res
        vis.add(node)
        res.push(node)
        
        for(let e of this.list[node]){
            if(!vis.has(e.node)){
                this.dfsR(e.node,vis,res)
            }
        }
        
        return res
    }
    
    shortest(s,e=null){
        if(!this.list[s])return null
        let dis ={}
        let vis = new Set
        for(let k in this.list){
            dis[k]=Infinity
        }
        dis[s]=0
        
        while(true){
            let minNode = null
            let minV = Infinity
            for(let v in dis){
                if(!vis.has(v) && dis[v]<minV){
                    minV = dis[v]
                    minNode =v
                }
            }
            if(minNode===null)break
            vis.add(minNode)
            for(let e of this.list[minNode]){
                let newDis = e.w + dis[minNode]
                if(dis[e.node]>newDis)dis[e.node]=newDis
            }
        }
        console.log(dis)
    }
    
    hasCycle1(){
        let vis= new Set()
        const dfs=(v,parent)=>{
            vis.add(v)
            for(let e of this.list[v]){
                if(!vis.has(e.node)){
                    if(dfs(e.node,v))return true
                }
                else if(e.node !== parent){ // why are we checking this 
                    return true
                }
                
            }
            return false
        }
        
        for(let node in this.list){
            if(!vis.has(node)){
                if(dfs(node,null))return true// checks all vertex starting as null parent to see if any cycle exist
            }
        }
        return false
    }
    hasCycle(){
        let vis=new Set()
        const dfs=(v,parent)=>{
            vis.add(v)
            for(let e of this.list[v]){
                if(!vis.has(e.node)){
                    if(dfs(e.node,v))return true
                }else if(e.node !== parent){
                    return true
                }
            }
            return false
        }
        
        for(let key in this.list){
            if(!vis.has(key)){
                if(dfs(key,null))return true
            }
        }
        return false
    }
     
}
const g = new graph()

g.addV('A')
g.addV('B')
g.addV('C')
g.addV('D')
g.addEv('A','B',2)
g.addEv('B','C',5)
g.addEv('C','D',4)
g.addEv('C','D',1)
g.disp()
g.bfs('A')
g.dfs('A')
g.shortest('A')
console.log(g.hasCycle()) 