class Node{
    constructor(){
        this.child ={}
        this.prefix =0
        this.eow =0
    }
}
//root()-> t-h,e
class trie{
    constructor(){
        this.root = new Node()
    }
    insert(w){
        let temp = this.root
        for(let c of w){
            if(!temp.child[c]){
                temp.child[c]= new Node()
            }
            temp =temp.child[c]
            temp.prefix +=1
        }
        temp.eow+=1
    }
    
    search(w){
        let temp = this.root
        for(let c of w){
            if(!temp.child[c])return false
            temp= temp.child[c]
        }
         console.log(temp.eow!==0)
        return temp.eow!==0
    }
    
    prefix(w){
        let temp = this.root
        for(let c of w ){
            if(!temp.child[c])return false
            temp = temp.child[c]
        }
        return true
    }
    
    countWords(w){//checking how many entry of duplicate
        let temp  = this.root
        for(let c of w){
            if(!temp.child[c])return false
            temp =temp.child[c]
        }
         console.log(temp.eow)
        return temp.eow
    }
    
    countPrefix(w){ //starting with that prefix
        let temp = this.root
        for(let c of w){
            if(!temp.child[c])return false
            temp = temp.child[c]
        }
        console.log(temp.prefix)
        return temp.prefix
    }
    // [the,then]-> t-1,h-1,e-1,n-0 as we decrement each letterif there are no child and that curr node prefix is 0 delete that node 
    delete(w){
        if(!this.search(w))return false
        let temp =this.root
        let stack=[]
        for(let c of w ){
            stack.push([temp,c])
            temp =temp.child[c]
            temp.prefix --
        }
        temp.eow--
        
        while(stack.length){
            let [prev,c] = stack.pop()
            let next = prev.child[c]
            if(next.prefix===0 && next.eow ===0 && Object.keys(next.child).length===0 ){
                delete prev.child[c]
            }else{
                break
            }
        }
        
        console.log('word delete:',w)
        return true
    }
    
    auto(pre){
        let temp = this.root
        for(let c of pre ){
            if(!temp.child[c])return false
            temp =temp.child[c]
        }
        // there,then,their
        let res =[]
        const dfs = (node,word)=>{
            if(node.eow>0){
                let i=0
                while(i<node.eow){
                    res.push(pre+word)
                    i++
                }
            }
            for(let c in node.child){
                dfs(node.child[c],word+c)
            }
        }
        
        dfs(temp,'')
        
        console.log(res)
        
        
        
    }
    
    longestCommonPrefix(){
        let temp =this.root
        let lcp =''
        while(true){
            let k = Object.keys(temp.child)
            if(k.length !==1||temp.eow >0)break
            let char =k[0]
            lcp += char
            temp = temp.child[char]
        }
        console.log(lcp)
        return lcp
    }
    CountWordsWithPrefix(pre){
        let temp = this.root
        let res =0 
        for(let c of pre){//checks prefix
            if(!temp.child[c])return 0
            temp= temp.child[c] 
        }
        
        const dfs =(node,n)=>{
            res+=node.eow
            for(let next in node.child){
                dfs(node.child[next],res)
            }
            
            return res
        }
        dfs(temp,res)
        
        console.log(pre,'=>words:',res)
        return res
        
    }
    
}

const t =new trie()
t.insert('the')
t.insert('there')
t.insert('then')
t.insert('then')
t.insert('their')
t.auto('th')
t.CountWordsWithPrefix('t')
t.longestCommonPrefix( )
t.insert('that')
t.auto('th')
t.CountWordsWithPrefix('t')
t.longestCommonPrefix( )
 
//  Word Search II – find words from a dictionary on a 2D board using Trie + backtracking.

// Replace Words – given a sentence, replace words with the shortest prefix from a dictionary.

// Unique Prefix for Words – find the shortest prefix for each word that makes it unique.