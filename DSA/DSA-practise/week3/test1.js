class Node{
    constructor(v){
        this.val = v
        this.left = null
        this.right = null
    }
}

class BST{
    constructor(){
        this.root =null
    }
    add(v){
        const newNode =new Node(v)
        if(!this.root){
            this.root=newNode
            return true
        }
        let temp = this.root
        while(true){
            if(temp.val===v)return null
            if(temp.val>v){
                if(!temp.left){
                    temp.left =newNode 
                    return true
                }
                temp = temp.left 
            }else{
                if(!temp.right){
                    temp.right = newNode 
                    return true
                }
                temp = temp.right 
            }
        }
    }
    
    bfs(){
        if(!this.root)return false
        let temp = this.root
        let q =[],res =[]
        
        while(q.length){
            temp = q.shift()
            res.push(temp.val) 
            if(temp.left)q.push(temp.left)
            if(temp.right)q.push(temp.right)
        }
        console.log(res)
    }
    // dfs(node=this.root,vis=new Set,res=[]){
    //     if()10
    //  5 12
    // 3
    //   4
    // }
    // lc -efficiencent= check all method,6 based on each ,method 
    
    lastLeaf(){ // 
        if(!this.root)return false
        let temp = this.root
        let q = [],res=[]
        q.push(temp)
        while(q.length){
            temp= q.shift()
            if(!temp.right && !temp.left){
                res.push(temp.val)
            }
             
                if(temp.left)q.push(temp.left)
                if(temp.right)q.push(temp.right)
            
                
        }
        console.log(res)
    }
}
const b = new BST()
b.add(10)
b.add(5)
b.add(12)
b.add(3)
b.add(4)
b.add(11)
b.add(13)
b.lastLeaf( )