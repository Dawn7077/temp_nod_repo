class heap{
    constructor(){
        this.arr =[]
    }
    add(v){//minheap look up 
        this.arr.push(v)
        let i= this.arr.length-1
        while(i>0){
            let p = Math.floor((i-1)/2)
            if(this.arr[i]<this.arr[p]){
                [this.arr[i], this.arr[p]]= [this.arr[p],this.arr[i]]
                i=p
            }else break
        }
    }
    disp(){
        console.log(this.arr)
    }
    delete(){
        if(this.arr.length===0)return null
        if(this.arr.length===1)return this.arr.pop()
        let t = this.arr[0]
        this.arr[0] =this.arr.pop() 
        let i=0
        while(i<this.arr.length){
            let m = i ,len = this.arr.length
            let l = 2*i+1, r = 2*i+2
            if(l<len && this.arr[l]<this.arr[m])m=l
            if(r<len && this.arr[r]<this.arr[m])m=r

            if(i!==m){
                [this.arr[i],this.arr[m]] = [this.arr[m],this.arr[i]]
                i=m
            }else break
        }
        console.log(t,'deleted')
        return t
    }
    
    heapsort(){
        let a=[]
        while(this.arr.length){
            a.push(this.delete())
        }
        console.log(a)
        return a 
    }

    haepify(a){
        if(a.length===0)return null
        let i = Math.floor((a.length-1)/2)
        for(;i>=0;i--){
            let j =i
            while(j<a.length){
                let l = 2*j+1,r = 2*j+2,m=j
                
                if(l<a.length && a[l]<a[m])m=l
                if(r<a.length && a[r]<a[m])m=r

                if(j!==m){
                    [a[j],a[m]]=[a[m],a[j]]
                    j=m
                }else break
            }
        }
        let ar = a
        console.log(ar)
        console.log(this.heapifySort(ar))
        return ar
    }
    heapifySort(a){
        let res =[] 
        while(a.length>0){
            let t = a[0]
            if(a.length>1){
                a[0] =a.pop() 
            }else{
                a.pop()
            }

            res.push(t) 
            let i=0
            while(i<a.length){
                let l=2*i+1, r=2*i+2,m=i

                if(l<a.length && a[l]<a[m])m=l
                if(r<a.length && a[r]<a[m])m=r

                if(i!==m){
                    [a[i],a[m]] =[a[m],a[i]]
                    i=m
                }else break
            }
        }

        return res
    }
}
const h = new heap()
h.add(10)
h.add(12)
h.add(6)
h.add(8)
h.add(3)
h.add(14)
h.add(1)
h.add(2)
h.add(17)
h.add(4) 
let t = h.haepify([1, 10, 5, 8, 9, 2, 4])
 
 



//     10
//  5      14
//4  7    12 15
//3  9   11    17




// 1. Binary Tree (BT)

// Key skills: traversal variations, recursion, DFS/BFS, height/depth calculations, path-based problems.

// Top 5 Questions:

// Level Order + Zigzag Traversal

// Problem: Print nodes in level order, and for alternate levels, reverse the order.

// Techniques: BFS, queue, level tracking.

// Diameter of Binary Tree

// Problem: Longest path between any two nodes.

// Techniques: DFS, recursion, returning multiple values (height + diameter).

// Lowest Common Ancestor (LCA)

// Problem: Find LCA of two nodes in BT.

// Techniques: DFS, recursion, backtracking.

// Serialize & Deserialize Binary Tree

// Problem: Convert a tree into a string and reconstruct it.

// Techniques: DFS/BFS, recursion, queue.

// Sum of Root-to-Leaf Paths

// Problem: Calculate sum/value represented by paths (e.g., 1->2->3 as 123).

// Techniques: DFS, path tracking.

// 2. Binary Search Tree (BST)

// Key skills: properties of BST, searching, insertion, deletion, range queries.

// Top 5 Questions:

// Validate BST

// Problem: Check if a binary tree is a valid BST.

// Techniques: DFS with min/max constraints.

// Inorder Successor/Predecessor

// Problem: Find next higher/lower node in BST.

// Techniques: BST traversal, iterative & recursive methods.

// Kth Smallest / Largest Element

// Problem: Find kth element in BST.

// Techniques: Inorder traversal, counting, recursion.

// BST to Doubly Linked List

// Problem: Flatten BST into sorted doubly linked list.

// Techniques: DFS, in-order traversal, pointer manipulation.

// Range Sum in BST

// Problem: Sum all nodes within a given range.

// Techniques: DFS with pruning based on BST property.

// 3. Heap (Min/Max Heap, Priority Queue)

// Key skills: heap operations, priority management, heapify, using heaps for optimization.

// Top 5 Questions:

// Kth Largest/Smallest Element in Array

// Problem: Use heap to find kth largest/smallest efficiently.

// Techniques: Min-heap/Max-heap, heapify.

// Merge K Sorted Arrays

// Problem: Efficiently merge multiple sorted arrays.

// Techniques: Min-heap of size K, priority queue.

// Top K Frequent Elements

// Problem: Find elements with highest frequency.

// Techniques: HashMap + Heap, frequency counting.

// Median in Data Stream

// Problem: Maintain median dynamically with insertions.

// Techniques: Two heaps (max-heap + min-heap).

// Heap Sort

// Problem: Sort an array using heap.

// Techniques: Build heap + extract max/min iteratively.

// 4. Trie (Prefix Tree)

// Key skills: string storage, prefix search, autocomplete, word search, backtracking.

// Top 5 Questions:

// Implement Trie

// Problem: Insert, search, and startsWith operations.

// Techniques: Trie node struct, recursion/iteration.

// Longest Common Prefix

// Problem: Find LCP among an array of strings.

// Techniques: Trie traversal.

// Autocomplete System

// Problem: Given prefix, return all words in trie starting with it.

// Techniques: DFS/BFS on trie.

// Word Search II

// Problem: Find all words from a dictionary in a 2D board.

// Techniques: Trie + Backtracking.

// Count Words with Prefix

// Problem: Count number of words starting with a given prefix.

// Techniques: Trie node counters.

// 5. Graph

// Key skills: BFS/DFS, shortest path, cycle detection, connected components, topological sort.

// Top 5 Questions:

// Detect Cycle in Directed and Undirected Graph

// Techniques: DFS, BFS, parent tracking, visited sets.

// Topological Sort

// Problem: Order tasks given dependencies.

// Techniques: DFS post-order or Kahn’s algorithm (BFS).

// Shortest Path (Unweighted Graph)

// Problem: Find shortest path from source to all nodes.

// Techniques: BFS.

// Number of Connected Components

// Problem: Count clusters in a graph.

// Techniques: DFS/BFS.

// Dijkstra / Bellman-Ford

// Problem: Weighted shortest path (non-negative and negative weights).

// Techniques: Min-priority queue, relaxation.

// ✅ Strategy Tip:

// For each topic, after solving these, try variations:

// Binary Tree: root-to-leaf sums, path sum counts, tree reconstruction.

// BST: iterative solutions, balanced BST (AVL/Red-Black) concepts.

// Heap: sliding window max/min.

// Trie: multi-level autocomplete, delete words.

// Graph: BFS vs DFS for path/count problems, edge cases with disconnected graphs.