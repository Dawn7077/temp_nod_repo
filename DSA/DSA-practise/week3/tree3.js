class Node{
    constructor(v){
        this.val =v
        this.left =null
        this.right =null
        
    }
}

class BST{
    constructor(){
        this.root=null
    }
    add(v){
        const node = new Node(v)
        let temp = this.root
        if(!this.root){
            this.root = node
            return
        }
        while(true){
            if(temp.val===v)return false
            if(temp.val>v){
                if(!temp.left){
                    temp.left =node
                    return true
                }
                temp=temp.left
            }else{
                if(!temp.right){
                    temp.right =node
                    return true
                }
                temp = temp.right
            }
        }
    }
    
    search(v){
        let temp =this.root
        if(!temp)return null
        while(true){
            if(temp.val===v)return true
            else if(temp.val>v){
                if(!temp.left)return false
                temp = temp.left
            }else{
                if(!temp.right)return false
                temp = temp.right
            }
                
        }
}

    min(node =this.root){
        if(!node)return null
        if(!node.left)return node
        return this.min(node.left)
    }
    max(node=this.root){
        if(!node)return null
        if(!node.right)return node
        return this.max(node.right)
    }
    
    deleteNode(v){
        let t  = this.delete(this.root,v)
        this.root =t 
        return `${v}=>${t.val}`
    
    }
    
    delete(node,v){
        if(!node) return null
        if(node.val>v)node.left = this.delete(node.left,v)
        else if(node.val<v)node.right = this.delete(node.right,v)
        else{
            if(!node.right && !node.left)return null 
            else if(!node.left)return node.right
            else if(!node.right)return node.left
            else{
                let temp  = this.max(node.left)
                node.val = temp.val
                node.left = this.delete(node.left,node.val)
            }
        }
        
        return node
    }


    bfs(){
        let res=[],temp=this.root ,q=[]
        if(!temp)return
        q.push(temp)
        let i=0
        while(i<q.length){
            temp = q[i]
            res.push(temp.val)
            if(temp.left)q.push(temp.left)
            if(temp.right)q.push(temp.right)
            i++
        }
        
        console.log(res)
        return res
    }
    dfsPre(){
        let stack=[],res=[],temp =this.root
        if(!temp)return []
        stack.push(temp)
        while(stack.length){
            temp = stack.pop()
            res.push(temp.val)
            if(temp.right)stack.push(temp.right)
            if(temp.left)stack.push(temp.left)
            
        }
        console.log(res)
    }
    dfsIn(){
        if(!this.root)return null
        let stack=[],res=[]
        stack.push(this.root)
        while(stack.length){
            let node = stack.pop()
            if(node.right)stack.push(node.right)
            res.push(node.val)
            if(node.left)stack.push(node.left)
        }
        console.log(res)
    }
    dfsPreR(temp=this.root, res=[]){
        if(!temp)return res
        res.push(temp.val)
        if(temp.left)this.dfsPreR(temp.left,res)
        if(temp.right)this.dfsPreR(temp.right,res)
        
        return res
    }
    dfsInOR(temp=this.root, res=[]){
        if(!temp)return res
        if(temp.left)this.dfsInOR(temp.left,res)
        res.push(temp.val)
        if(temp.right)this.dfsInOR(temp.right,res)
        
        return res
    }
    dfsPostR(temp=this.root, res=[]){
        if(!temp)return res
        if(temp.left)this.dfsPostR(temp.left,res)
        if(temp.right)this.dfsPostR(temp.right,res)
        res.push(temp.val)
        
        return res
    }
    
    ksmallest(k){
        let a  = this.dfsInOR()
        if(k>a.length-1)return 'null not found'
        return a[k-1]
    }

    heightE(node=this.root){
        if(!node)return -1
        return 1 + Math.max(this.heightE(node.left),this.heightE(node.right))
    }

    heightN(node=this.root){
        if(!node)return 0
        let l  = this.heightN(node.left)
        let r  = this.heightN(node.right)
        return Math.max(l,r)+1
    }

}
const b = new BST()
b.add(10)
b.add(5)
b.add(14)
b.add(4)
b.add(3)
b.add(12)
b.add(15)
b.add(7)
b.add(9)
b.add(17)
b.add(11)
b.dfsPre()
b.dfsIn()
console.log(b.dfsInOR())
console.log(b.ksmallest(11))

//     10
//  5      14
//4  7    12 15
//3  9   11    17