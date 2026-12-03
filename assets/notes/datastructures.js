/* Module 5 · Data Structures — beginner-first notes. Section order must match the module's themes in data/meta.js. */
window.NOTES = window.NOTES || {};
window.NOTES.datastructures = {
  icon: "🗂️",
  tagline: "Ways of organising data in memory so the operations you need are fast.",
  sections: [

/* 0 */ { h: "1. Why data structures?", html: `
<p>A <b>data structure</b> is a way of <b>organising and storing data so it can be accessed and changed efficiently</b>. Think of how you organise things at home: a stack of plates, a queue at a shop, a filing cabinet with labelled drawers, a family tree. Each organisation makes some jobs easy and others hard.</p>

<h4>There's no single "best" structure</h4>
<p>Every structure is a <b>trade-off</b>. A hash table gives very fast lookups but uses extra memory; an array gives instant access by position but is slow to insert into the middle. Choosing the wrong structure <b>can</b> make a program much slower. There is <b>no</b> structure that's best for every program, and a single app often uses <b>several</b> different structures, even for the same records.</p>

<h4>Linear vs non-linear</h4>
<ul>
<li><b>Linear</b>: items are in a sequence, one after another. <b>Array, linked list, stack, queue</b>.</li>
<li><b>Non-linear</b>: an item can connect to <b>many</b> others. <b>Tree, graph</b>.</li>
</ul>
<p>"Stack and queue are non-linear" is false. A pair "one linear, then one non-linear" = <b>stack and tree</b>.</p>
<p>A <b>tree</b> is a special kind of graph that has <b>no cycles</b> (no loops back). Folders containing sub-folders form a tree.</p>

<h4>Abstract data type (ADT) vs implementation</h4>
<p>An <b>ADT</b> describes <b>what operations a structure supports and how they behave</b>, not <i>how</i> it's stored in memory. "A queue lets you add at the rear and remove from the front" is an ADT. You could implement it with an array or a linked list; that's a separate decision. (Like "a car has a steering wheel and pedals": that's the interface; the engine type is the implementation.)</p>

<h4>Two basic operations</h4>
<p><b>Traversal</b> = visiting <b>every</b> element. <b>Searching</b> = locating a <b>particular</b> element.</p>

<h4>Python's built-in structures</h4>
<table><tr><th>Python</th><th>Looks like</th><th>Key fact</th></tr>
<tr><td>list</td><td><code>[3, "a", 2.5]</code></td><td>Ordered, changeable (mutable), can mix types</td></tr>
<tr><td>tuple</td><td><code>(3, 4)</code></td><td><b>Immutable</b>: can't change after creation</td></tr>
<tr><td>dictionary</td><td><code>{"Ana": 91, "Bo": 78}</code></td><td>Associates <b>keys with values</b> (a hash table)</td></tr>
<tr><td>set</td><td><code>{1, 2, 3}</code></td><td>Stores <b>unique</b> elements, no duplicates</td></tr></table>
<p>Also true: a <b>linked list</b> connects nodes through references/pointers, and a <b>heap</b> is a tree-based structure commonly used to build <b>priority queues</b>.</p>

<p class="checks-h">Check yourself</p>
<details class="check"><summary>A printer must process documents in the order they arrived. Which structure?</summary><div><p>A queue (first in, first out).</p></div></details>
<details class="check"><summary>Queue (front→rear) Ada, Bo, Cy. Dequeue, enqueue Di, dequeue. Who's at the front?</summary><div><p>Dequeue removes Ada → Bo, Cy. Enqueue Di → Bo, Cy, Di. Dequeue removes Bo → <b>Cy</b> is at the front.</p></div></details>
<details class="check"><summary>Empty queue: enqueue 17, 23, 41, dequeue, enqueue 58, dequeue, enqueue 64, dequeue. Front?</summary><div><p>17,23,41 → remove 17 → 23,41,58 → remove 23 → 41,58,64 → remove 41 → front is <b>58</b>.</p></div></details>`},

/* 1 */ { h: "2. Arrays vs linked lists", html: `
<h4>Arrays</h4>
<p>An <b>array</b> stores items in <b>consecutive memory slots</b>, like houses numbered along a street. Each item has an <b>index</b> starting at <b>0</b>. Because the slots are evenly spaced, the computer can <b>calculate</b> where any item is instantly:</p>
<pre>address of item i = start address + i × (size of each item)</pre>
<div class="ex" data-t="array addresses">
<p>Start 2000, 8 bytes per element, index 5: 2000 + 5 × 8 = <b>2040</b>.<br>Start 100, 4 bytes per slot, index 4: 100 + 4 × 4 = <b>116</b>.</p>
</div>
<p>So reading <b>any</b> index takes the same time: index 500 is as fast as index 5. That's <b>O(1)</b>, constant time.</p>
<p>Indexes start at 0, so a list of 6 items has indexes 0–5. The <b>last valid index is 5</b>, not 6. <code>Numbers = [2, 4, 10, 5, 15, 3]</code> → <code>Numbers[3]</code> = <b>5</b> (count 0, 1, 2, 3).</p>

<h4>Inserting into an array is slow</h4>
<p>To insert into the middle, every later item must <b>shift one place right</b> to make room. Insert at index 0 of n items → all n items move.</p>
<div class="ex" data-t="insert 80 at index 1 of [72, 85, 91, _]">
<ol><li>Move 91 from index 2 to 3: [72, 85, 91, 91]</li><li>Move 85 from index 1 to 2: [72, 85, 85, 91]</li><li>Put 80 at index 1: <b>[72, 80, 85, 91]</b></li></ol>
<p>Shift <b>from the end</b> first. Shifting from the front would <b>overwrite values before they've been moved</b>.</p>
</div>

<h4>Static vs dynamic arrays</h4>
<p>A <b>static array</b> has a fixed size; it <b>cannot</b> grow automatically. A <b>dynamic array</b> (like a Python list) has a <b>capacity</b> that can be bigger than its current <b>length</b>. When it's full and you add another item, it <b>creates a larger memory block and copies all existing elements across</b>.</p>

<h4>Linked lists</h4>
<p>A <b>singly linked list</b> is a chain of <b>nodes</b>. Each node stores a <b>value</b> and a <b>link (pointer) to the next node</b>. The last node's next is <b>null</b> (nothing). Nodes can be anywhere in memory, like a treasure hunt where each clue tells you where the next clue is.</p>
<pre>head → [7|•]→[11|•]→[3|•]→[2|•]→[9|null]</pre>
<p>Traversing from the head prints <b>7 → 11 → 3 → 2 → 9</b>.</p>
<ul>
<li><b>No direct access</b>: to reach the 50th or 100th node you must <b>follow links from the head</b>. Reaching node 500 takes much longer than node 5. Access by position is <b>O(n)</b>, not O(1).</li>
<li><b>Easy insertion</b>: inserting at the head, or after a node you're already at, just changes a couple of links; <b>no shifting</b>. Main advantage: it can grow or shrink without shifting existing elements.</li>
</ul>
<div class="ex" data-t="insert X between A and B in A → B → C">
<ol><li><code>X.next ← A.next</code> (X now points to B)</li><li><code>A.next ← X</code> (A now points to X)</li></ol>
<p>Order matters! If you first set <code>A.next ← X</code>, you lose your only link to B and the rest of the list.</p>
</div>
<table><tr><th>Operation</th><th>Array</th><th>Linked list</th></tr>
<tr><td>Read item at index i</td><td><b>O(1)</b></td><td>O(n)</td></tr>
<tr><td>Insert at the front</td><td>O(n), shift everything</td><td><b>O(1)</b></td></tr>
<tr><td>Memory</td><td>One contiguous block</td><td>Extra pointer per node</td></tr></table>

<h4>Circular queues (an array used as a ring)</h4>
<p>A queue stored in an array where the end <b>wraps around</b> to the start. The next free slot = <b>(front + count) mod capacity</b>.</p>
<div class="ex">
<p>Capacity 5, front 3, count 4: (3 + 4) mod 5 = 7 mod 5 = <b>2</b>.<br>Capacity 4, front 3, 2 items: (3 + 2) mod 4 = <b>1</b> (not 0).</p>
</div>`},

/* 2 */ { h: "3. Stacks & queues", html: `
<h4>Stack: Last In, First Out (LIFO)</h4>
<p>Like a <b>pile of plates</b>: you add to the top and take from the top. Items are added and removed at the <b>same end</b>.</p>
<ul>
<li><b>push</b>: put an item on top.</li>
<li><b>pop</b>: <b>remove</b> and return the top item. (Pop does remove it; <b>peek</b> looks without removing.)</li>
</ul>
<div class="ex" data-t="tracing a stack">
<pre>push 1      [1]
push 2      [1, 2]
push 3      [1, 2, 3]
pop  → 3    [1, 2]
push 4      [1, 2, 4]
pop  → 4    [1, 2]        top is 2</pre>
<p>Another: push A, push B, pop, push C, push D, pop → stack [A, C], top <b>C</b>. And push A, B, C, pop, push D, pop: the second pop returns <b>D</b>. Push 5, 3, 6, then pop → removes <b>6</b>.</p>
</div>
<p>In Python: <code>stack.append("C")</code> pushes; <code>stack.pop()</code> pops; <code>stack[-1]</code> peeks at the top. After pushing A, B, C and popping, <code>stack[-1]</code> is <b>B</b>.</p>
<p>Uses of a stack: <b>undo history</b>, the <b>Back</b> button, <b>checking that brackets match</b>, and <b>keeping track of function calls</b> (the call stack). In recursion, the <b>last call made finishes first</b>: for factorial(3), <b>factorial(1)</b> returns first.</p>

<h4>Queue: First In, First Out (FIFO)</h4>
<p>Like a <b>line at a shop</b>: join at the back (<b>enqueue</b>), leave from the front (<b>dequeue</b>). Items leave <b>in the order they arrived</b>, so the oldest goes first. A queue does <b>not</b> remove the most recent item.</p>
<div class="ex">
<p>Python <code>deque</code>: append A, B, C; popleft twice (removes A, B) → <code>queue[0]</code> is <b>C</b>. A queue receiving A, B, C, D removes <b>A</b> first.</p>
</div>
<p class="tip">Stack = <b>LIFO</b>, queue = <b>FIFO</b>. Any statement swapping these is false.</p>
<p>Uses: printer jobs, serving requests in arrival order, and <b>BFS</b> (BFS uses a queue; DFS uses a stack).</p>

<h4>Variations</h4>
<ul>
<li><b>Deque</b> (double-ended queue): add and remove at <b>both ends</b>. An <b>input-restricted</b> deque adds at one end only but removes from both.</li>
<li><b>Priority queue</b>: serves the item with the <b>highest priority</b> first, <b>not</b> the one that arrived first. In a <b>min</b>-priority queue, the smallest number = most urgent.</li>
</ul>
<div class="ex" data-t="priority queue">
<p>Alice (3), Bob (1), Cara (2) → extract() returns <b>Bob</b>. Jobs arrive Ed (2), Flo (1), Gus (3) → served <b>Flo, Ed, Gus</b>.</p>
</div>
<p>With a stack that has spare capacity and a circular-array queue, push/pop/enqueue/dequeue are all O(1). What takes O(n)? <b>Linear search in an unsorted list</b>.</p>`},

/* 3 */ { h: "4. Hash tables", html: `
<p>A <b>hash table</b> lets you find a value by its <b>key</b> almost instantly, without searching. Python dictionaries are hash tables.</p>

<h4>How it works</h4>
<p>The table is an array of <b>buckets</b> (slots). A <b>hash function</b> turns the key into a bucket number, deciding <b>where the key is stored</b>. A common simple one: <b>key mod (number of buckets)</b>, i.e. the remainder after dividing.</p>
<div class="ex" data-t="computing buckets">
<p>7 buckets (0–6), bucket = key mod 7:</p>
<ul><li>50 → 50 ÷ 7 = 7 remainder <b>1</b> → bucket 1.</li><li>22 → 22 ÷ 7 = 3 remainder <b>1</b> → slot 1.</li></ul>
</div>
<p>To look up a key, compute the same hash and go straight to that bucket, so on average lookup takes <b>O(1)</b> time and <b>doesn't grow</b> with the number of keys (given a good hash function and a table that isn't too full).</p>

<h4>Collisions</h4>
<p>A <b>collision</b> is when <b>two different keys get the same bucket</b>. It's normal and expected; different keys <b>can</b> share an index.</p>
<div class="ex" data-t="collisions">
<p>key mod 10: 23 → 3 and 43 → 3, so <b>23 and 43 collide</b>.<br>key mod 7: 10, 17, 24 → all remainder 3 → <b>all three land in bucket 3 and form a chain</b>.</p>
</div>
<p>With <b>chaining</b>, each bucket holds a small list, so colliding keys are <b>all kept</b>. Nothing is lost.</p>

<h4>Load factor and slowness</h4>
<p><b>Load factor</b> = keys ÷ buckets. 12 keys in 8 buckets → <b>1.5</b>. Lookups get slow, possibly as slow as scanning a list, when:</p>
<ul><li>many keys hash to the same bucket,</li><li>the load factor is very high and the table is never resized,</li><li>the hash function is poor.</li></ul>
<p>Hash tables do <b>not</b> keep keys in sorted order, so they're bad for listing keys alphabetically (use a BST or sort the keys).</p>`},

/* 4 */ { h: "5. Trees", html: `
<p>A <b>tree</b> is a hierarchy, like a family tree or folders on your computer.</p>
<pre>          8          ← root
        /   \\
       4     12      ← 4 is the parent of 2 and 6
      / \\
     2   6           ← 2, 6 and 12 are leaves</pre>
<ul>
<li><b>Root</b>: the top node. Every other node has <b>exactly one parent</b>.</li>
<li><b>Child</b>: a node directly below another.</li>
<li><b>Leaf</b>: a node with <b>no children</b>.</li>
<li><b>Binary tree</b>: each node has <b>at most two children</b> (left and right).</li>
</ul>

<h4>Binary search tree (BST)</h4>
<p>A binary tree with one rule: for every node, <b>all values in its left subtree are smaller</b> and <b>all values in its right subtree are larger</b>.</p>
<p><b>Searching</b>: start at the root; if the target is smaller go left, if larger go right. Repeat.</p>
<div class="ex" data-t="searching a BST">
<p>In the tree above, search for 6: compare <b>8</b> (6 is smaller → left), <b>4</b> (6 is larger → right), <b>6</b> found. Compared: 8, 4, 6.</p>
</div>
<p><b>Inserting</b>: search for the value; where you fall off the tree is where it goes.</p>
<div class="ex" data-t="building a BST">
<p>Insert 8, 3, 10, 1, 6: 8 is the root; 3 &lt; 8 → left; 10 &gt; 8 → right; 1 &lt; 8, &lt; 3 → left of 3; 6 &lt; 8, &gt; 3 → <b>right child of 3</b>.</p>
<p>In the tree built from 8, 4, 12, 2, 6, where does 7 go? 7 &lt; 8 → left to 4; 7 &gt; 4 → right to 6; 7 &gt; 6 → <b>right child of 6</b>.</p>
</div>

<h4>Balance matters</h4>
<p>Search speed depends on the tree's <b>height</b>. A balanced tree of 7 nodes has height 3, so 3 checks at most. But insert sorted values <b>1, 2, 3, 4, 5</b> and every node only has a right child: the tree becomes a <b>chain</b> (basically a linked list), and search becomes O(n). So "a BST with 7 nodes never needs more than 3 checks" is false; it depends on the shape. Inserting 1, 3, 8, 10 in order isn't balanced either.</p>
<p><b>AVL trees</b> are self-balancing BSTs: at every node, the heights of the left and right subtrees may differ by <b>at most one</b>.</p>

<h4>Traversals</h4>
<ul>
<li><b>Preorder</b>: node, then left subtree, then right subtree. For the tree above: <b>8, 4, 2, 6, 12</b>.</li>
<li><b>Inorder</b>: left, node, right. For a BST this visits keys in <b>ascending order</b>: 2, 4, 6, 8, 12.</li>
<li><b>Postorder</b>: left, right, node.</li>
</ul>

<h4>Deleting with the successor</h4>
<p>The <b>successor</b> of a key is the <b>next larger key</b> in sorted order (go right once, then all the way left). To delete a node with two children, replace it with its successor.</p>
<div class="ex">
<p>BST: 8 with children 3 and 10; 3 has children 1 and 6; 6 has right child 7. Delete 3: its successor is the smallest value in its right subtree, <b>6</b>, so 6 takes its place.</p>
</div>

<h4>Heaps</h4>
<p>A <b>binary heap</b> is a <b>complete</b> binary tree (filled level by level, left to right) that follows the <b>heap-order property</b>. In a <b>min-heap</b>, every parent is smaller than or equal to its children, so the <b>smallest value is always at the root</b>.</p>
<ul>
<li>Values 7, 3, 9, 1, 5 as a min-heap → root is <b>1</b>.</li>
<li>A heap is <b>not</b> fully sorted left to right; only parent ≤ children is guaranteed. Only the root is guaranteed smaller than everything else.</li>
<li>Heaps are used to build <b>priority queues</b>.</li>
</ul>

<h4>Other trees in the questions</h4>
<ul>
<li><b>Behaviour trees</b> (robots, game AI): a <b>selector (?)</b> node <b>tries its children in order until one succeeds</b>.</li>
<li><b>Disjoint Set Union (DSU)</b>: tracks groups. <b>Find</b> returns the <b>representative</b> of an element's group; <b>Union</b> merges two groups into one.</li>
</ul>`},

/* 5 */ { h: "6. Graphs", html: `
<p>A <b>graph</b> is a set of <b>vertices</b> (nodes, representing objects: people, stations, buildings) connected by <b>edges</b> (connections between two vertices: friendships, train lines, roads).</p>
<ul>
<li><b>Undirected</b> graph: edges work <b>both ways</b> (friendship). <b>Directed</b>: one way only (following someone on social media).</li>
<li><b>Weighted</b>: edges have costs (minutes, km).</li>
<li><b>Degree</b> of a vertex = number of edges touching it. Edges A–B, A–C, B–C, C–D → C touches A, B, D → degree <b>3</b>.</li>
<li><b>Connected component</b>: a group of vertices all reachable from each other. A–B, A–C, C–D links all four → <b>1</b> component.</li>
</ul>

<h4>Storing a graph</h4>
<p><b>Adjacency matrix</b>: an n × n grid; cell [row, column] = 1 if there's an edge, else 0. A graph with 100 vertices needs 100 × 100 = <b>10,000</b> cells (not 200).</p>
<div class="ex" data-t="adjacency matrix">
<p>Nicky–Darren, Nicky–Neil, Darren–Glen, Neil–Glen.</p>
<table><tr><th></th><th>Nicky</th><th>Darren</th><th>Neil</th><th>Glen</th></tr><tr><td><b>Nicky</b></td><td>0</td><td>1</td><td>1</td><td><b>0</b></td></tr><tr><td><b>Darren</b></td><td>1</td><td>0</td><td>0</td><td>1</td></tr><tr><td><b>Neil</b></td><td>1</td><td>0</td><td>0</td><td>1</td></tr><tr><td><b>Glen</b></td><td>0</td><td>1</td><td>1</td><td>0</td></tr></table>
<p>Row Nicky, column Glen = <b>0</b>: they're not directly linked.</p>
</div>
<p><b>Adjacency list</b>: each vertex keeps a list of its neighbours. For a <b>sparse</b> graph (few edges, e.g. 1,000 vertices but only 3,000 edges), the list uses <b>far less memory</b> than a 1,000,000-cell matrix.</p>

<h4>Least-cost route</h4>
<div class="ex">
<p>Two-way edges L–C 2, C–B 3, L–B 9, B–G 2. L–B–G = 9 + 2 = 11. L–C–B–G = 2 + 3 + 2 = <b>7 minutes</b>, which is cheaper despite more edges.</p>
</div>`},

/* 6 */ { h: "7. Which structure fits?", html: `
<p>Match the job to the behaviour you need:</p>
<table><tr><th>You need…</th><th>Use</th><th>Example</th></tr>
<tr><td>Fast access by position; rarely insert in the middle</td><td><b>Array</b></td><td>Pixels in an image</td></tr>
<tr><td>Frequent insert/delete without shifting</td><td><b>Linked list</b></td><td>A playlist you keep rearranging</td></tr>
<tr><td>Most recent first (undo, back)</td><td><b>Stack</b></td><td><b>Back button</b>, undo the most recent change</td></tr>
<tr><td>Arrival order</td><td><b>Queue</b></td><td><b>Printer jobs</b>, serving library requests</td></tr>
<tr><td>Most urgent first</td><td><b>Priority queue</b> (heap)</td><td>Hospital triage</td></tr>
<tr><td>Look up by key fast</td><td><b>Hash table</b></td><td>Student ID → record</td></tr>
<tr><td>Hierarchy</td><td><b>Tree</b></td><td>Computer <b>folders</b></td></tr>
<tr><td>Network of connections</td><td><b>Graph</b></td><td>A <b>metro map</b></td></tr></table>
<p>A library that must (1) serve requests in arrival order and (2) undo the most recent change → <b>(1) queue, (2) stack</b>.</p>
<div class="ex" data-t="guessing 1 to 100">
<p>Always guessing the middle halves the range each time: 100 → 50 → 25 → 13 → 7 → 4 → 2 → 1. That's at most <b>7 guesses</b> (2⁷ = 128 ≥ 100). Same idea as binary search.</p>
</div>
<p>Pseudocode tracing: <code>x ← 4; x ← x × 2; x ← x − 3</code> → 4, 8, <b>5</b>.</p>`},

/* 7 */ { h: "8. Putting it together (mixed questions)", html: `
<ul>
<li><code>sum ← 0; FOR x IN [3, 1, 5]: sum ← sum + x</code> → 3, 4, <b>9</b>.</li>
<li><code>x ← 5; x ← x + 3</code> → x is <b>8</b>, not 3.</li>
<li>A dynamic array's <b>capacity can be larger than its length</b>. A static array can't grow automatically.</li>
<li>The <b>undo</b> feature is naturally a <b>stack</b>.</li>
<li>DSU <b>Union</b> combines two separate groups into one.</li>
<li>A <b>CNN</b> (convolutional neural network) mainly detects <b>local patterns</b> in images (see Connectionist AI).</li>
</ul>
<div class="ex" data-t="epochs and batches">
<p>1,200 training examples, batch size 100 → 12 updates per epoch. 5 epochs × 12 = <b>60 parameter updates</b>.</p>
</div>`}
  ],

  traps: [
    "Stack = LIFO (same end). Queue = FIFO (oldest leaves first). Don't swap them.",
    "pop removes the top item; peek only looks.",
    "Priority queues serve by priority, NOT arrival order.",
    "Stacks and queues are LINEAR; trees and graphs are non-linear.",
    "Array index access is O(1); linked list access by position is O(n).",
    "Indexes start at 0: 6 items → last index 5.",
    "Array address = start + index × size.",
    "Insert into an array by shifting from the END.",
    "Linked-list insert: X.next ← A.next FIRST, then A.next ← X.",
    "Hash collisions are normal; chaining keeps every key. Hash tables are NOT sorted.",
    "Load factor = keys ÷ buckets.",
    "BST: left smaller, right larger. Inorder traversal gives ascending order.",
    "Inserting sorted values into a BST makes an unbalanced chain.",
    "Min-heap: smallest at the root, but NOT sorted left to right.",
    "An adjacency matrix for n vertices has n² cells; lists are better for sparse graphs.",
    "BFS uses a queue; DFS uses a stack.",
    "An ADT says WHAT operations do, not HOW they're stored."
  ],

  glossary: [["Data structure","A way to organise data for efficient use"],["ADT","Operations/behaviour without implementation"],["Linear structure","Items in sequence: array, list, stack, queue"],["Non-linear structure","Items with many links: tree, graph"],["Traversal","Visiting every element"],["Array","Contiguous slots, O(1) index access"],["Dynamic array","Grows by copying into a bigger block"],["Linked list","Nodes with value + pointer to next"],["Null","'Nothing' — end of a linked list"],["Stack","LIFO: push/pop at the top"],["Queue","FIFO: enqueue rear, dequeue front"],["Deque","Add/remove at both ends"],["Circular queue","Array queue that wraps around"],["Priority queue","Serves the highest priority first"],["Hash table","Key → bucket via a hash function"],["Hash function","Computes a key's bucket"],["Collision","Two keys share a bucket"],["Chaining","Bucket holds a list of colliding keys"],["Load factor","Keys ÷ buckets"],["Tree","Hierarchy with no cycles"],["Root / leaf","Top node / node with no children"],["Binary search tree","Left smaller, right larger"],["Successor","Next larger key"],["AVL tree","BST with subtree heights differing ≤ 1"],["Heap","Complete tree; min-heap has smallest at root"],["Graph","Vertices connected by edges"],["Degree","Number of edges at a vertex"],["Adjacency matrix / list","Grid of 0/1 / list of neighbours"],["DSU","Disjoint Set Union: Find and Union groups"]]
};
